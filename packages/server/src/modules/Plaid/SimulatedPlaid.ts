import * as fs from 'fs';
import * as path from 'path';

/**
 * A stand-in for Plaid, chosen with `PLAID_ENV=simulated` (test mode). It
 * answers the calls the bank feed makes (`LedgerExt/Bank`) from feeds kept on
 * disk, in Plaid's own shapes, so connecting a bank, reading its lines by
 * cursor and everything after run the code they run against Plaid. Nothing
 * here reaches the network.
 *
 * A feed is one login at one institution (an "item"): its accounts and their
 * lines, oldest first. Lines are only ever added to the end, so a cursor is
 * the count of lines already handed over. A feed is made and added to through
 * `ledger/simulated-bank` (`LedgerExt/Bank/SimulatedBank.controller.ts`).
 *
 * The public token of a feed is `simulated-public-<item id>` and its access
 * token `simulated-access-<item id>`.
 */

export const SIMULATED_PLAID_ENV = 'simulated';

export interface SimulatedAccount {
  account_id: string;
  name: string;
  mask: string | null;
  /** Plaid's account type: `depository` or `credit`. */
  type: string;
  subtype: string | null;
  /** The balance before the feed's first line. */
  opening_balance: number;
}

export interface SimulatedTransaction {
  transaction_id: string;
  account_id: string;
  /** The day it posted, YYYY-MM-DD. */
  date: string;
  /** Plaid's sign: money leaving the account is positive. */
  amount: number;
  name: string;
  merchant_name: string | null;
}

export interface SimulatedFeed {
  item_id: string;
  institution_id: string;
  institution_name: string;
  accounts: SimulatedAccount[];
  transactions: SimulatedTransaction[];
}

const PUBLIC_PREFIX = 'simulated-public-';
const ACCESS_PREFIX = 'simulated-access-';
const ITEM_ID = /^[A-Za-z0-9_-]{1,80}$/;

/** A refusal in the shape Plaid's client throws, which the bank feed reads. */
function refusal(code: string, message: string): Error {
  const error: any = new Error(message);
  error.response = {
    data: {
      error_type: 'INVALID_INPUT',
      error_code: code,
      error_message: message,
    },
  };
  return error;
}

const cents = (amount: number) => Math.round(amount * 100);

export class SimulatedPlaid {
  constructor(private readonly dir: string) {}

  // ------------------------------------------------------------ feeds --

  private file(itemId: string): string {
    if (!ITEM_ID.test(itemId)) {
      throw refusal('INVALID_FIELD', 'The simulated feed id is not valid.');
    }
    return path.join(this.dir, `${itemId}.json`);
  }

  public read(itemId: string): SimulatedFeed | null {
    const file = this.file(itemId);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf8')) as SimulatedFeed;
  }

  private write(feed: SimulatedFeed): void {
    fs.mkdirSync(this.dir, { recursive: true });
    const file = this.file(feed.item_id);
    const draft = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(draft, JSON.stringify(feed));
    fs.renameSync(draft, file);
  }

  /**
   * Makes a feed, or replaces its institution and accounts. The lines of a
   * feed that exists are kept: lines already handed over cannot be taken
   * back, as at a bank.
   */
  public put(
    feed: Omit<SimulatedFeed, 'transactions'> & {
      transactions?: SimulatedTransaction[];
    },
  ): SimulatedFeed {
    const existing = this.read(feed.item_id);
    const next: SimulatedFeed = {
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

  /**
   * Adds lines to the end of a feed. A line whose id the feed already holds
   * is left as it is, so sending the same lines twice adds them once.
   */
  public append(
    itemId: string,
    transactions: SimulatedTransaction[],
  ): SimulatedFeed {
    const feed = this.read(itemId);
    if (!feed) {
      throw refusal('ITEM_NOT_FOUND', 'The simulated feed was not found.');
    }
    const accounts = new Set(feed.accounts.map((a) => a.account_id));
    const held = new Set(feed.transactions.map((t) => t.transaction_id));

    for (const t of transactions) {
      if (!accounts.has(t.account_id)) {
        throw refusal(
          'INVALID_ACCOUNT_ID',
          `The simulated feed has no account ${t.account_id}.`,
        );
      }
      if (held.has(t.transaction_id)) continue;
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

  public remove(itemId: string): void {
    const file = this.file(itemId);
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }

  private byAccess(accessToken: string): SimulatedFeed {
    const feed = String(accessToken).startsWith(ACCESS_PREFIX)
      ? this.read(String(accessToken).slice(ACCESS_PREFIX.length))
      : null;
    if (!feed) {
      throw refusal('ITEM_NOT_FOUND', 'The simulated feed was not found.');
    }
    return feed;
  }

  /** The accounts as Plaid shows them, each with its balance after `upTo` lines. */
  private accounts(feed: SimulatedFeed, upTo: number) {
    const moved = new Map<string, number>();
    for (const t of feed.transactions.slice(0, upTo)) {
      moved.set(t.account_id, (moved.get(t.account_id) ?? 0) + cents(t.amount));
    }
    return feed.accounts.map((a) => {
      // Money leaving is positive: it lowers a deposit account and raises
      // what is owed on a card.
      const sign = a.type === 'credit' ? 1 : -1;
      const current =
        (cents(a.opening_balance) + sign * (moved.get(a.account_id) ?? 0)) /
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

  // ----------------------------------------------- Plaid's own calls --

  public async linkTokenCreate(_request: unknown) {
    return { data: { link_token: 'simulated-link-token' } };
  }

  public async itemPublicTokenExchange(request: { public_token: string }) {
    const token = String(request.public_token ?? '');
    const itemId = token.startsWith(PUBLIC_PREFIX)
      ? token.slice(PUBLIC_PREFIX.length)
      : '';
    if (!itemId || !this.read(itemId)) {
      throw refusal(
        'INVALID_PUBLIC_TOKEN',
        'The public token names no simulated feed.',
      );
    }
    return {
      data: { access_token: `${ACCESS_PREFIX}${itemId}`, item_id: itemId },
    };
  }

  public async accountsGet(request: { access_token: string }) {
    const feed = this.byAccess(request.access_token);
    return {
      data: {
        accounts: this.accounts(feed, feed.transactions.length),
        item: { item_id: feed.item_id, institution_id: feed.institution_id },
      },
    };
  }

  public async institutionsGetById(request: { institution_id: string }) {
    const dir = fs.existsSync(this.dir) ? fs.readdirSync(this.dir) : [];
    for (const name of dir) {
      if (!name.endsWith('.json')) continue;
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

  public async transactionsSync(request: {
    access_token: string;
    cursor?: string;
    count?: number;
  }) {
    const feed = this.byAccess(request.access_token);
    const from = Math.min(
      Math.max(0, Number(request.cursor ?? 0) || 0),
      feed.transactions.length,
    );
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

  public async itemRemove(request: { access_token: string }) {
    // The connection ends; the feed stays, so it can be connected again.
    this.byAccess(request.access_token);
    return { data: { request_id: 'simulated' } };
  }
}
