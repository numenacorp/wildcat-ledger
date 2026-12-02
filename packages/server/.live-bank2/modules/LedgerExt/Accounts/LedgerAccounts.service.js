"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerAccountsService = void 0;
const versions_1 = require("../common/versions");
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const CreateAccount_service_1 = require("../../Accounts/CreateAccount.service");
const DeleteAccount_service_1 = require("../../Accounts/DeleteAccount.service");
const ActivateAccount_service_1 = require("../../Accounts/ActivateAccount.service");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const ExtSettings_service_1 = require("../common/ExtSettings.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const LedgerRows_service_1 = require("../common/LedgerRows.service");
const decimal_1 = require("../common/decimal");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const fiscalYear_1 = require("../Workspaces/fiscalYear");
const ExtMarkedAccounts_service_1 = require("./ExtMarkedAccounts.service");
const ExtAccountTree_service_1 = require("./ExtAccountTree.service");
const chart_1 = require("./chart");
const LedgerAccounts_constants_1 = require("./LedgerAccounts.constants");
const TREE_TABLE = 'ext_account_tree';
let LedgerAccountsService = class LedgerAccountsService {
    constructor(tenantKnex, cls, uow, tree, externalIds, metadata, settings, ledgerRows, locator, workspaces, marked, audit) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.uow = uow;
        this.tree = tree;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.settings = settings;
        this.ledgerRows = ledgerRows;
        this.locator = locator;
        this.workspaces = workspaces;
        this.marked = marked;
        this.audit = audit;
    }
    logAccount(action, accountId, before, trx, code) {
        return this.audit.record({
            action,
            subject: LedgerExt_constants_1.ExtRecordKind.Account,
            subjectId: accountId,
            number: code ?? before?.code ?? null,
            before,
        }, trx);
    }
    async list(query = {}) {
        const defaults = await this.ledgerDefaults();
        const basis = query.basis ?? defaults.basis;
        const from = query.from ? (0, timestamps_1.toPlainDate)(query.from) : null;
        const notBefore = query.includeBeforeStart === 'true' ? null : defaults.booksStartOn;
        const trackingOptionIds = await this.trackingOptionIds(query);
        const to = query.to ? (0, timestamps_1.toPlainDate)(query.to) : null;
        const priorYears = to
            ? await this.ledgerRows.balances({
                to: (0, timestamps_1.previousDay)((0, fiscalYear_1.fiscalYearStart)(to, defaults.fiscalYearStartMonth)),
                notBefore,
                basis,
                trackingOptionIds,
            })
            : null;
        const [accounts, nodes, balances, opening, posted, helperIds] = await Promise.all([
            this.accountRows(),
            this.tree.list(),
            this.ledgerRows.balances({
                from,
                to,
                notBefore,
                basis,
                trackingOptionIds,
            }),
            from
                ? this.ledgerRows.balances({
                    to: (0, timestamps_1.previousDay)(from),
                    notBefore,
                    basis,
                    trackingOptionIds,
                })
                : null,
            this.ledgerRows.postedAccountIds(),
            this.helperAccountIds(),
        ]);
        const nodeById = new Map(nodes.map((node) => [node.accountId, node]));
        const presented = accounts.filter((account) => nodeById.has(account.id) || posted.has(account.id));
        const ids = presented.map((account) => account.id);
        const [metadata, externalIds] = await Promise.all([
            this.metadata.getMany(LedgerExt_constants_1.ExtRecordKind.Account, ids),
            this.externalIds.findExternalIds(LedgerExt_constants_1.ExtRecordKind.Account, ids),
        ]);
        const childrenOf = new Map();
        nodes.forEach((node) => {
            if (node.parentAccountId === null)
                return;
            childrenOf.set(node.parentAccountId, [
                ...(childrenOf.get(node.parentAccountId) ?? []),
                node.accountId,
            ]);
        });
        const own = (totals, accountId) => {
            const balance = totals.get(accountId);
            return balance
                ? (0, decimal_1.toThousandths)(balance.debit) - (0, decimal_1.toThousandths)(balance.credit)
                : 0n;
        };
        const withDescendants = (totals, accountId, seen = new Set()) => {
            if (seen.has(accountId))
                return 0n;
            seen.add(accountId);
            return (childrenOf.get(accountId) ?? []).reduce((total, childId) => total + withDescendants(totals, childId, seen), own(totals, accountId));
        };
        return presented
            .map((account) => {
            const node = nodeById.get(account.id);
            const hasChildren = (childrenOf.get(account.id) ?? []).length > 0;
            return {
                id: account.id,
                code: node?.code ?? null,
                name: node?.name ?? account.name,
                accountType: account.accountType,
                parentId: node?.parentAccountId ?? null,
                isTypeRoot: Boolean(node?.isTypeRoot),
                version: node?.version ?? 1,
                active: Boolean(account.active),
                externalId: externalIds.get(account.id) ?? null,
                metadata: metadata.get(account.id) ?? null,
                deletable: !posted.has(account.id) &&
                    !hasChildren &&
                    !this.isProtected(account, helperIds),
                balance: (0, decimal_1.fromThousandths)(withDescendants(balances, account.id)),
                ownBalance: (0, decimal_1.fromThousandths)(own(balances, account.id)),
                ...(opening
                    ? {
                        openingBalance: (0, decimal_1.fromThousandths)(withDescendants(opening, account.id)),
                        ownOpeningBalance: (0, decimal_1.fromThousandths)(own(opening, account.id)),
                    }
                    : {}),
                ...(priorYears &&
                    ['income', 'expense'].includes((0, chart_1.rootTypeOf)(account.accountType))
                    ? {
                        priorYearsBalance: (0, decimal_1.fromThousandths)(withDescendants(priorYears, account.id)),
                    }
                    : {}),
            };
        })
            .sort((a, b) => Number(a.code === null) - Number(b.code === null) ||
            (a.code ?? '').localeCompare(b.code ?? '', 'en', { numeric: true }) ||
            a.name.localeCompare(b.name, 'en') ||
            a.id - b.id);
    }
    async get(accountId) {
        await this.nodeOrThrow(accountId);
        return (await this.list()).find((account) => account.id === accountId);
    }
    async create(dto) {
        if (!(0, chart_1.rootTypeOf)(dto.accountType)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_TYPE_NOT_FOUND, `"${dto.accountType}" is not an account type.`);
        }
        if (chart_1.SINGLE_ACCOUNT_TYPES.includes(dto.accountType)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_TYPE_SINGLE, `An organization holds one account of type "${dto.accountType}", and it already exists.`);
        }
        if (dto.parentId !== undefined && dto.parentId !== null) {
            await this.assertParentAllowed(dto.accountType, dto.parentId);
        }
        let logged = null;
        const { recordId, created, replayed } = await this.externalIds.createOnce({
            kind: LedgerExt_constants_1.ExtRecordKind.Account,
            externalId: dto.externalId,
            body: dto,
            describe: async (id) => ({
                state: 'live',
                version: (await this.tree.get(id))?.version ?? 1,
            }),
            create: async (trx) => {
                const id = await this.createInTransaction({
                    name: dto.name,
                    code: dto.code ?? null,
                    accountType: dto.accountType,
                    parentAccountId: dto.parentId ?? null,
                    metadata: dto.metadata,
                }, trx);
                logged = await this.logAccount('create', id, null, trx, dto.code);
                return id;
            },
            read: async (id) => id,
        });
        const account = await this.get(recordId);
        if (created)
            await this.audit.finish(logged, account);
        return { account, created, replayed };
    }
    async createChild(parentId, dto) {
        await this.nodeOrThrow(parentId);
        const parent = await this.accountRowOrThrow(parentId);
        const parentMetadata = await this.metadata.get(LedgerExt_constants_1.ExtRecordKind.Account, parentId);
        const metadata = parentMetadata || dto.metadata
            ? { ...(parentMetadata ?? {}), ...(dto.metadata ?? {}) }
            : undefined;
        const accountType = chart_1.SINGLE_ACCOUNT_TYPES.includes(parent.accountType)
            ? parent.accountType === 'accounts-receivable'
                ? 'other-current-asset'
                : 'other-current-liability'
            : parent.accountType;
        const [accountId, logged] = await this.uow.withTransaction(async (trx) => {
            const id = await this.createInTransaction({
                name: dto.name,
                code: dto.code ?? null,
                accountType,
                parentAccountId: parentId,
                metadata,
            }, trx);
            return [id, await this.logAccount('create', id, null, trx, dto.code)];
        });
        const account = await this.get(accountId);
        await this.audit.finish(logged, account);
        return account;
    }
    async edit(accountId, dto) {
        await this.nodeOrThrow(accountId);
        const account = await this.accountRowOrThrow(accountId);
        const changes = {};
        if (dto.name !== undefined)
            changes.name = dto.name;
        if (dto.code !== undefined)
            changes.code = dto.code === '' ? null : dto.code;
        if (dto.parentId !== undefined) {
            if (dto.parentId !== null) {
                if ((await this.tree.get(accountId))?.isTypeRoot) {
                    throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_IS_TYPE_ROOT, 'The account is a type root and cannot be moved under another account.', { accountIds: [accountId] });
                }
                await this.assertParentAllowed(account.accountType, dto.parentId);
                await this.assertNotCircular(accountId, dto.parentId);
            }
            changes.parentAccountId = dto.parentId;
        }
        const version = (0, versions_1.requireVersion)(dto.version);
        const before = await this.get(accountId);
        const logged = await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await (0, versions_1.raiseVersion)(trx, TREE_TABLE, { accountId }, version);
            await this.tree.update(accountId, changes, trx);
            await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.Account, accountId, dto.metadata, trx);
            return this.logAccount('edit', accountId, before, trx);
        }), () => this.get(accountId));
        const after = await this.get(accountId);
        await this.audit.finish(logged, after);
        return after;
    }
    async delete(accountId, expected) {
        await this.nodeOrThrow(accountId);
        const version = (0, versions_1.requireVersion)(expected);
        const account = await this.accountRowOrThrow(accountId);
        const [nodes, posted, helperIds] = await Promise.all([
            this.tree.list(),
            this.ledgerRows.postedAccountIds(),
            this.helperAccountIds(),
        ]);
        if (nodes.find((node) => node.accountId === accountId)?.isTypeRoot) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_IS_TYPE_ROOT, 'The account is a type root and cannot be deleted.', { accountIds: [accountId] });
        }
        if (this.isProtected(account, helperIds)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_PREDEFINED, 'The account is predefined and cannot be deleted.');
        }
        if (nodes.some((node) => node.parentAccountId === accountId)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_HAS_CHILDREN, 'The account has child accounts and cannot be deleted.');
        }
        if (posted.has(accountId)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_HAS_ASSOCIATED_TRANSACTIONS, 'The account has transactions and cannot be deleted.');
        }
        const knex = this.tenantKnex();
        const [asset, loan] = await Promise.all([
            knex('ext_fixed_assets')
                .where({ accountId })
                .orWhere({ accumulatedAccountId: accountId })
                .first(),
            knex('ext_loans').where({ accountId }).first(),
        ]);
        if (asset || loan) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_IN_USE, `The account is used by a ${asset ? 'fixed asset' : 'loan'} and cannot be deleted.`, asset
                ? { fixedAssetId: Number(asset.id) }
                : { loanId: Number(loan.id) });
        }
        const deleteAccount = await this.locator.resolve(DeleteAccount_service_1.DeleteAccount);
        const before = await this.get(accountId);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await (0, versions_1.raiseVersion)(trx, TREE_TABLE, { accountId }, version);
            await this.logAccount('delete', accountId, before, trx);
            await deleteAccount.deleteAccount(accountId, trx);
            await this.tree.remove(accountId, trx);
            await this.metadata.remove(LedgerExt_constants_1.ExtRecordKind.Account, accountId, trx);
            await this.externalIds.markDeleted(LedgerExt_constants_1.ExtRecordKind.Account, accountId, trx);
        }), () => this.get(accountId));
    }
    async setArchived(accountId, archived, expected) {
        await this.nodeOrThrow(accountId);
        const version = (0, versions_1.requireVersion)(expected);
        const [nodes, accounts, helperIds] = await Promise.all([
            this.tree.list(),
            this.accountRows(),
            this.helperAccountIds(),
        ]);
        const ids = [];
        const walk = (id) => {
            if (ids.includes(id))
                return;
            ids.push(id);
            nodes
                .filter((node) => node.parentAccountId === id)
                .forEach((node) => walk(node.accountId));
        };
        walk(accountId);
        if (archived) {
            const nodeById = new Map(nodes.map((node) => [node.accountId, node]));
            const rowById = new Map(accounts.map((row) => [Number(row.id), row]));
            const roots = ids.filter((id) => nodeById.get(id)?.isTypeRoot);
            const kept = ids.filter((id) => this.isProtected(rowById.get(id), helperIds));
            if (roots.length > 0) {
                throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_IS_TYPE_ROOT, 'The account is a type root and cannot be archived.', { accountIds: roots });
            }
            if (kept.length > 0) {
                throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_PREDEFINED, kept.includes(accountId)
                    ? 'The account is predefined and cannot be archived.'
                    : 'An account beneath this one is predefined, so it cannot be archived.', { accountIds: kept });
            }
        }
        const activate = await this.locator.resolve(ActivateAccount_service_1.ActivateAccount);
        const before = await this.get(accountId);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction((trx) => (0, versions_1.raiseVersion)(trx, TREE_TABLE, { accountId }, version)), () => this.get(accountId));
        for (const id of ids) {
            await activate.activateAccount(id, !archived);
        }
        const logged = await this.uow.withTransaction((trx) => this.logAccount(archived ? 'archive' : 'restore', accountId, before, trx));
        const after = await this.get(accountId);
        await this.audit.finish(logged, after);
        return after;
    }
    async briefs(accountIds) {
        const ids = [...new Set(accountIds)];
        const briefs = new Map();
        if (ids.length === 0)
            return briefs;
        const [accounts, nodes, metadata] = await Promise.all([
            this.tenantKnex()('accounts')
                .whereIn('id', ids)
                .select('id', 'name', 'accountType'),
            this.tree.list(),
            this.metadata.getMany(LedgerExt_constants_1.ExtRecordKind.Account, ids),
        ]);
        const nodeById = new Map(nodes.map((node) => [node.accountId, node]));
        accounts.forEach((account) => {
            const id = Number(account.id);
            const node = nodeById.get(id);
            briefs.set(id, {
                id,
                code: node?.code ?? null,
                name: node?.name ?? account.name,
                accountType: account.accountType,
                metadata: metadata.get(id) ?? null,
            });
        });
        return briefs;
    }
    async assertPresented(accountIds) {
        const ids = [...new Set(accountIds)];
        if (ids.length === 0)
            return;
        const [accounts, nodes] = await Promise.all([
            this.tenantKnex()('accounts').whereIn('id', ids).select('id'),
            this.tree.list(),
        ]);
        const existing = new Set(accounts.map((account) => Number(account.id)));
        const presented = new Set(nodes.map((node) => node.accountId));
        const missing = ids.filter((id) => !existing.has(id) || !presented.has(id));
        if (missing.length > 0) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_NOT_FOUND, 'An account was not found.', { accountIds: missing }, common_1.HttpStatus.NOT_FOUND);
        }
    }
    async assertPostable(accountIds) {
        const ids = [...new Set(accountIds)];
        if (ids.length === 0)
            return;
        await this.assertPresented(ids);
        const [nodes, accounts] = await Promise.all([
            this.tree.list(),
            this.tenantKnex()('accounts').whereIn('id', ids).select('id', 'active'),
        ]);
        const rootIds = new Set(nodes.filter((node) => node.isTypeRoot).map((node) => node.accountId));
        const roots = ids.filter((id) => rootIds.has(id));
        if (roots.length > 0) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_IS_TYPE_ROOT, 'A type root groups accounts and takes no postings. Post to an account beneath it.', { accountIds: roots });
        }
        const archived = accounts
            .filter((account) => !account.active)
            .map((account) => Number(account.id));
        if (archived.length > 0) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_ARCHIVED, 'An account is archived and takes no new line. Restore it first.', { accountIds: archived });
        }
    }
    async nodeOrThrow(accountId, trx) {
        const node = Number.isInteger(accountId)
            ? await this.tree.get(accountId, trx)
            : null;
        if (!node) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_NOT_FOUND, 'The account was not found.', { accountId }, common_1.HttpStatus.NOT_FOUND);
        }
        return node;
    }
    createWithin(input, trx) {
        return this.createInTransaction({ ...input, code: null }, trx);
    }
    async rootOf(rootType, trx) {
        const [nodes, accounts] = await Promise.all([
            this.tree.list(trx),
            (trx ?? this.tenantKnex())('accounts').select('id', 'accountType'),
        ]);
        const typeOf = new Map(accounts.map((account) => [Number(account.id), account.accountType]));
        const parentOf = new Map(nodes.map((node) => [node.accountId, node.parentAccountId]));
        const beneath = new Map();
        nodes.forEach((node) => {
            let top = node.accountId;
            for (let i = 0; i < nodes.length && parentOf.get(top); i += 1) {
                top = parentOf.get(top);
            }
            beneath.set(top, (beneath.get(top) ?? 0) + 1);
        });
        const roots = nodes
            .filter((node) => node.parentAccountId === null &&
            (0, chart_1.rootTypeOf)(typeOf.get(node.accountId) ?? '') === rootType)
            .map((node) => node.accountId)
            .sort((a, b) => (beneath.get(b) ?? 0) - (beneath.get(a) ?? 0) || a - b);
        return roots[0] ?? null;
    }
    async createInTransaction(input, trx) {
        const createAccount = await this.locator.resolve(CreateAccount_service_1.CreateAccountService);
        const created = await createAccount.createAccount({
            name: this.tree.internalName(input.name, null, (0, crypto_1.randomBytes)(6).toString('hex')),
            accountType: input.accountType,
        }, trx);
        await this.tree.register({
            accountId: created.id,
            parentAccountId: input.parentAccountId,
            name: input.name,
            code: input.code === '' ? null : input.code,
        }, trx);
        await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.Account, created.id, input.metadata, trx);
        return created.id;
    }
    async assertParentAllowed(accountType, parentId) {
        const parentNode = await this.tree.get(parentId);
        const parent = parentNode
            ? await this.tenantKnex()('accounts').where({ id: parentId }).first()
            : null;
        if (!parent) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.PARENT_ACCOUNT_NOT_FOUND, 'The parent account was not found.', { parentId }, common_1.HttpStatus.NOT_FOUND);
        }
        if ((0, chart_1.rootTypeOf)(parent.accountType) !== (0, chart_1.rootTypeOf)(accountType)) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.PARENT_ACCOUNT_HAS_DIFFERENT_TYPE, `The parent account is ${(0, chart_1.rootTypeOf)(parent.accountType)}, and the account is ${(0, chart_1.rootTypeOf)(accountType)}.`);
        }
    }
    async assertNotCircular(accountId, parentId) {
        const nodes = await this.tree.list();
        const parentOf = new Map(nodes.map((node) => [node.accountId, node.parentAccountId]));
        let current = parentId;
        let steps = 0;
        while (current !== null && steps <= nodes.length) {
            if (current === accountId) {
                throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_PARENT_CIRCULAR, 'An account cannot be moved under itself or one of its descendants.');
            }
            current = parentOf.get(current) ?? null;
            steps += 1;
        }
    }
    isProtected(account, helperIds) {
        return (Boolean(account.predefined) ||
            chart_1.SINGLE_ACCOUNT_TYPES.includes(account.accountType) ||
            helperIds.has(account.id));
    }
    async trackingOptionIds(query) {
        if (query.trackingCategory === undefined) {
            if (query.trackingOption !== undefined) {
                throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.TRACKING_OPTION_WITHOUT_CATEGORY, 'A tracking option is named with the tracking category it belongs to.');
            }
            return null;
        }
        const knex = this.tenantKnex();
        const category = await knex('tracking_categories')
            .where({ name: query.trackingCategory })
            .first();
        if (!category)
            return [];
        const options = knex('tracking_category_options')
            .where({ categoryId: category.id })
            .select('id');
        if (query.trackingOption !== undefined) {
            options.whereIn('name', query.trackingOption);
        }
        return (await options).map((option) => Number(option.id));
    }
    async helperAccountIds() {
        return this.marked.ids();
    }
    accountRows() {
        return this.tenantKnex()('accounts').select('id', 'name', 'slug', 'accountType', 'predefined', 'active');
    }
    async accountRowOrThrow(accountId) {
        const account = await this.tenantKnex()('accounts')
            .where({ id: accountId })
            .first();
        if (!account) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_NOT_FOUND, 'The account was not found.', { accountId }, common_1.HttpStatus.NOT_FOUND);
        }
        return account;
    }
    async ledgerDefaults() {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return {
            basis: workspace?.reportingBasis ?? 'accrual',
            booksStartOn: workspace?.booksStartOn ?? null,
            fiscalYearStartMonth: workspace?.fiscalYearStartMonth ?? 1,
        };
    }
};
exports.LedgerAccountsService = LedgerAccountsService;
exports.LedgerAccountsService = LedgerAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExtAccountTree_service_1.ExtAccountTreeService,
        ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        ExtSettings_service_1.ExtSettingsService,
        LedgerRows_service_1.LedgerRowsService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        LedgerWorkspaces_service_1.LedgerWorkspacesService,
        ExtMarkedAccounts_service_1.ExtMarkedAccountsService,
        ExtAudit_service_1.ExtAuditService])
], LedgerAccountsService);
//# sourceMappingURL=LedgerAccounts.service.js.map