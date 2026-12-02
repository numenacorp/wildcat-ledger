"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimulatedPlaid = exports.SIMULATED_PLAID_ENV = void 0;
const fs = require("fs");
const path = require("path");
exports.SIMULATED_PLAID_ENV = 'simulated';
const PUBLIC_PREFIX = 'simulated-public-';
const ACCESS_PREFIX = 'simulated-access-';
const ITEM_ID = /^[A-Za-z0-9_-]{1,80}$/;
function refusal(code, message) {
    const error = new Error(message);
    error.response = {
        data: {
            error_type: 'INVALID_INPUT',
            error_code: code,
            error_message: message,
        },
    };
    return error;
}
const cents = (amount) => Math.round(amount * 100);
class SimulatedPlaid {
    constructor(dir) {
        this.dir = dir;
    }
    file(itemId) {
        if (!ITEM_ID.test(itemId)) {
            throw refusal('INVALID_FIELD', 'The simulated feed id is not valid.');
        }
        return path.join(this.dir, `${itemId}.json`);
    }
    read(itemId) {
        const file = this.file(itemId);
        if (!fs.existsSync(file))
            return null;
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    write(feed) {
        fs.mkdirSync(this.dir, { recursive: true });
        const file = this.file(feed.item_id);
        const draft = `${file}.${process.pid}.tmp`;
        fs.writeFileSync(draft, JSON.stringify(feed));
        fs.renameSync(draft, file);
    }
    put(feed) {
        const existing = this.read(feed.item_id);
        const next = {
            item_id: feed.item_id,
            institution_id: feed.institution_id,
            institution_name: feed.institution_name,
            accounts: feed.accounts,
            transactions: existing?.transactions ?? [],
        };
        this.write(next);
        return feed.transactions?.length
            ? this.append(feed.item_id, feed.transactions)
            : next;
    }
    append(itemId, transactions) {
        const feed = this.read(itemId);
        if (!feed) {
            throw refusal('ITEM_NOT_FOUND', 'The simulated feed was not found.');
        }
        const accounts = new Set(feed.accounts.map((a) => a.account_id));
        const held = new Set(feed.transactions.map((t) => t.transaction_id));
        for (const t of transactions) {
            if (!accounts.has(t.account_id)) {
                throw refusal('INVALID_ACCOUNT_ID', `The simulated feed has no account ${t.account_id}.`);
            }
            if (held.has(t.transaction_id))
                continue;
            held.add(t.transaction_id);
            feed.transactions.push({
                transaction_id: String(t.transaction_id),
                account_id: String(t.account_id),
                date: String(t.date),
                amount: Number(t.amount),
                name: String(t.name),
                merchant_name: t.merchant_name ?? null,
            });
        }
        this.write(feed);
        return feed;
    }
    remove(itemId) {
        const file = this.file(itemId);
        if (fs.existsSync(file))
            fs.unlinkSync(file);
    }
    byAccess(accessToken) {
        const feed = String(accessToken).startsWith(ACCESS_PREFIX)
            ? this.read(String(accessToken).slice(ACCESS_PREFIX.length))
            : null;
        if (!feed) {
            throw refusal('ITEM_NOT_FOUND', 'The simulated feed was not found.');
        }
        return feed;
    }
    accounts(feed, upTo) {
        const moved = new Map();
        for (const t of feed.transactions.slice(0, upTo)) {
            moved.set(t.account_id, (moved.get(t.account_id) ?? 0) + cents(t.amount));
        }
        return feed.accounts.map((a) => {
            const sign = a.type === 'credit' ? 1 : -1;
            const current = (cents(a.opening_balance) + sign * (moved.get(a.account_id) ?? 0)) /
                100;
            return {
                account_id: a.account_id,
                name: a.name,
                official_name: a.name,
                mask: a.mask,
                type: a.type,
                subtype: a.subtype,
                balances: {
                    current,
                    available: a.type === 'credit' ? null : current,
                    iso_currency_code: 'USD',
                },
            };
        });
    }
    async linkTokenCreate(_request) {
        return { data: { link_token: 'simulated-link-token' } };
    }
    async itemPublicTokenExchange(request) {
        const token = String(request.public_token ?? '');
        const itemId = token.startsWith(PUBLIC_PREFIX)
            ? token.slice(PUBLIC_PREFIX.length)
            : '';
        if (!itemId || !this.read(itemId)) {
            throw refusal('INVALID_PUBLIC_TOKEN', 'The public token names no simulated feed.');
        }
        return {
            data: { access_token: `${ACCESS_PREFIX}${itemId}`, item_id: itemId },
        };
    }
    async accountsGet(request) {
        const feed = this.byAccess(request.access_token);
        return {
            data: {
                accounts: this.accounts(feed, feed.transactions.length),
                item: { item_id: feed.item_id, institution_id: feed.institution_id },
            },
        };
    }
    async institutionsGetById(request) {
        const dir = fs.existsSync(this.dir) ? fs.readdirSync(this.dir) : [];
        for (const name of dir) {
            if (!name.endsWith('.json'))
                continue;
            const feed = this.read(name.slice(0, -'.json'.length));
            if (feed?.institution_id === request.institution_id) {
                return {
                    data: {
                        institution: {
                            institution_id: feed.institution_id,
                            name: feed.institution_name,
                        },
                    },
                };
            }
        }
        throw refusal('INVALID_INSTITUTION', 'The institution was not found.');
    }
    async transactionsSync(request) {
        const feed = this.byAccess(request.access_token);
        const from = Math.min(Math.max(0, Number(request.cursor ?? 0) || 0), feed.transactions.length);
        const count = Math.min(Math.max(1, Number(request.count) || 100), 500);
        const to = Math.min(from + count, feed.transactions.length);
        return {
            data: {
                added: feed.transactions.slice(from, to).map((t) => ({
                    ...t,
                    pending: false,
                    iso_currency_code: 'USD',
                })),
                modified: [],
                removed: [],
                accounts: this.accounts(feed, to),
                next_cursor: String(to),
                has_more: to < feed.transactions.length,
            },
        };
    }
    async itemRemove(request) {
        this.byAccess(request.access_token);
        return { data: { request_id: 'simulated' } };
    }
}
exports.SimulatedPlaid = SimulatedPlaid;
//# sourceMappingURL=SimulatedPlaid.js.map