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
exports.LedgerFixedAssetsService = void 0;
const versions_1 = require("../common/versions");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const LedgerPostings_service_1 = require("../common/LedgerPostings.service");
const money_1 = require("../common/money");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtMarkedAccounts_service_1 = require("../Accounts/ExtMarkedAccounts.service");
const markedAccounts_1 = require("../Accounts/markedAccounts");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const TradePaymentViews_service_1 = require("../Trade/TradePaymentViews.service");
const books_constants_1 = require("./books.constants");
const OpeningEntries_service_1 = require("./OpeningEntries.service");
const ASSETS_TABLE = 'ext_fixed_assets';
const UPDATES_TABLE = 'ext_asset_value_updates';
const named = (value) => value !== null && value !== undefined;
let LedgerFixedAssetsService = class LedgerFixedAssetsService {
    constructor(tenantKnex, uow, externalIds, metadata, accounts, marked, lock, postings, openings) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.accounts = accounts;
        this.marked = marked;
        this.lock = lock;
        this.postings = postings;
        this.openings = openings;
    }
    async create(dto) {
        const accumulatedAccountId = await this.accountNamed(dto.accumulatedAccountId, dto.accumulatedAccountSlug, false);
        const funding = await this.openings.prepareFunding(dto.funding);
        const { recordId, replayed } = await this.externalIds.createOnce({
            kind: LedgerExt_constants_1.ExtRecordKind.FixedAsset,
            externalId: dto.externalId ?? undefined,
            body: dto,
            describe: async (id) => ({
                state: 'live',
                version: Number((await this.rowOrThrow(id)).version),
            }),
            create: async (trx) => {
                if (funding)
                    await this.lock.assertOpen([funding.postedOn], trx);
                const parentAccountId = (await this.marked.find('fixed-assets', trx)) ??
                    (await this.accounts.rootOf('asset', trx));
                const accountId = await this.accounts.createWithin({ name: dto.name, accountType: 'fixed-asset', parentAccountId }, trx);
                const [id] = await trx(ASSETS_TABLE).insert({
                    name: dto.name,
                    assetType: dto.assetType,
                    cost: (0, money_1.fromCents)((0, money_1.toCents)(dto.cost)),
                    salvageValue: named(dto.salvageValue)
                        ? (0, money_1.fromCents)((0, money_1.toCents)(dto.salvageValue))
                        : null,
                    usefulLifeMonths: dto.usefulLifeMonths ?? null,
                    accountId,
                    accumulatedAccountId,
                    createdAt: trx.fn.now(),
                    updatedAt: trx.fn.now(),
                });
                await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.FixedAsset, id, dto.metadata ?? null, trx);
                if (funding) {
                    await this.openings.post({
                        source: 'fixed_asset',
                        sourceId: id,
                        accountId,
                        cents: funding.cents,
                        postedOn: funding.postedOn,
                        againstAccountId: funding.againstAccountId,
                    }, trx);
                }
                return id;
            },
            read: async (id) => id,
        });
        return { asset: await this.get(recordId), replayed };
    }
    async edit(assetId, dto) {
        await this.rowOrThrow(assetId);
        const changes = {};
        if (dto.name !== undefined)
            changes.name = dto.name;
        if (dto.salvageValue !== undefined) {
            changes.salvageValue = named(dto.salvageValue)
                ? (0, money_1.fromCents)((0, money_1.toCents)(dto.salvageValue))
                : null;
        }
        if (dto.usefulLifeMonths !== undefined) {
            changes.usefulLifeMonths = dto.usefulLifeMonths;
        }
        if (dto.accumulatedAccountId !== undefined ||
            named(dto.accumulatedAccountSlug)) {
            changes.accumulatedAccountId = await this.accountNamed(dto.accumulatedAccountId, dto.accumulatedAccountSlug, false);
        }
        const version = (0, versions_1.requireVersion)(dto.version);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await (0, versions_1.raiseVersion)(trx, ASSETS_TABLE, { id: assetId }, version);
            await trx(ASSETS_TABLE)
                .where({ id: assetId })
                .update({ ...changes, updatedAt: trx.fn.now() });
            await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.FixedAsset, assetId, dto.metadata, trx);
        }), () => this.get(assetId));
        return this.get(assetId);
    }
    async get(assetId) {
        await this.rowOrThrow(assetId);
        return (await this.views([assetId]))[0];
    }
    async list(query) {
        const { page, pageSize } = (0, books_constants_1.paging)(query);
        const knex = this.tenantKnex();
        const [{ total }] = await knex(ASSETS_TABLE).count({ total: '*' });
        const rows = await knex(ASSETS_TABLE)
            .orderBy('id')
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('id');
        return {
            data: await this.views(rows.map((row) => Number(row.id))),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async createValueUpdate(dto) {
        const asset = await this.rowOrThrow(dto.assetId);
        const counterAccountId = await this.accountNamed(dto.counterAccountId, dto.counterAccountSlug, true);
        const postedOn = (0, timestamps_1.toPlainDate)(dto.postedOn);
        const { recordId, replayed } = await this.externalIds.createOnce({
            kind: LedgerExt_constants_1.ExtRecordKind.FixedAssetValueUpdate,
            externalId: dto.externalId ?? undefined,
            body: dto,
            create: async (trx) => {
                const held = await trx(ASSETS_TABLE)
                    .where({ id: asset.id })
                    .first()
                    .forUpdate();
                if (!named(held.accumulatedAccountId)) {
                    throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.ACCUMULATED_ACCOUNT_NOT_SET, 'The fixed asset has no accumulated account, which a value update posts to.', { assetId: Number(asset.id) });
                }
                await this.lock.assertOpen([postedOn], trx);
                const cents = (0, money_1.toCents)(dto.amount);
                const [id] = await trx(UPDATES_TABLE).insert({
                    assetId: Number(asset.id),
                    updateType: dto.updateType,
                    amount: (0, money_1.fromCents)(cents),
                    postedOn,
                    note: dto.note ?? null,
                    counterAccountId,
                    createdAt: trx.fn.now(),
                    updatedAt: trx.fn.now(),
                });
                await this.postings.replace(await this.openings.context(books_constants_1.VALUE_UPDATE_REFERENCE, id), [
                    { accountId: counterAccountId, cents, postedOn, basis: null },
                    {
                        accountId: Number(held.accumulatedAccountId),
                        cents: -cents,
                        postedOn,
                        basis: null,
                    },
                ], trx);
                return id;
            },
            read: async (id) => id,
        });
        return {
            update: (await this.valueUpdateViews([recordId]))[0],
            replayed,
        };
    }
    async listValueUpdates(query) {
        const { page, pageSize } = (0, books_constants_1.paging)(query);
        const scoped = () => {
            const q = this.tenantKnex()(UPDATES_TABLE);
            if (named(query.assetId) && query.assetId !== '') {
                q.where({ assetId: Number(query.assetId) || 0 });
            }
            return q;
        };
        const [{ total }] = await scoped().count({ total: '*' });
        const rows = await scoped()
            .orderBy([
            { column: 'postedOn', order: 'asc' },
            { column: 'id', order: 'asc' },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('id');
        return {
            data: await this.valueUpdateViews(rows.map((row) => Number(row.id))),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async accountNamed(accountId, slug, required) {
        if (named(accountId) && named(slug)) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.ACCOUNT_NAMED_ONCE, 'An account is named by its id or by its slug, and not by both.');
        }
        if (named(slug)) {
            if (!(0, markedAccounts_1.isMarkedAccountSlug)(slug)) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.ACCOUNT_NAMED_ONCE, `"${slug}" is not a slug a chart marks an account by.`, { slug });
            }
            return this.marked.get(slug);
        }
        if (named(accountId)) {
            await this.accounts.assertPostable([accountId]);
            return accountId;
        }
        if (required) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.ACCOUNT_NAMED_ONCE, 'The account is named by its id or by its slug.');
        }
        return null;
    }
    async views(assetIds) {
        if (assetIds.length === 0)
            return [];
        const kind = LedgerExt_constants_1.ExtRecordKind.FixedAsset;
        const rows = await this.tenantKnex()(ASSETS_TABLE).whereIn('id', assetIds);
        const [externalIds, metadata, briefs, openings] = await Promise.all([
            this.externalIds.findExternalIds(kind, assetIds),
            this.metadata.getMany(kind, assetIds),
            this.accounts.briefs(rows
                .flatMap((row) => [row.accountId, row.accumulatedAccountId])
                .filter(named)
                .map(Number)),
            this.openings.list('fixed_asset', assetIds),
        ]);
        const openingOf = new Map(openings.map((row) => [row.sourceId, row]));
        const rowById = new Map(rows.map((row) => [Number(row.id), row]));
        return assetIds
            .filter((id) => rowById.has(id))
            .map((id) => {
            const row = rowById.get(id);
            const opening = openingOf.get(id);
            return {
                id,
                externalId: externalIds.get(id) ?? null,
                version: Number(row.version),
                name: row.name,
                assetType: row.assetType,
                cost: (0, money_1.fromCents)((0, money_1.toCents)(String(row.cost))),
                salvageValue: named(row.salvageValue)
                    ? (0, money_1.fromCents)((0, money_1.toCents)(String(row.salvageValue)))
                    : null,
                usefulLifeMonths: named(row.usefulLifeMonths)
                    ? Number(row.usefulLifeMonths)
                    : null,
                metadata: metadata.get(id) ?? null,
                account: briefs.get(Number(row.accountId)) ?? null,
                accumulatedAccount: named(row.accumulatedAccountId)
                    ? (briefs.get(Number(row.accumulatedAccountId)) ?? null)
                    : null,
                funding: this.openings.fundingView(opening, 1),
                createdAt: (0, TradePaymentViews_service_1.toIso)(row.createdAt),
            };
        });
    }
    async valueUpdateViews(ids) {
        if (ids.length === 0)
            return [];
        const kind = LedgerExt_constants_1.ExtRecordKind.FixedAssetValueUpdate;
        const rows = await this.tenantKnex()(UPDATES_TABLE).whereIn('id', ids);
        const [externalIds, briefs] = await Promise.all([
            this.externalIds.findExternalIds(kind, ids),
            this.accounts.briefs(rows.map((row) => Number(row.counterAccountId))),
        ]);
        const rowById = new Map(rows.map((row) => [Number(row.id), row]));
        return ids
            .filter((id) => rowById.has(id))
            .map((id) => {
            const row = rowById.get(id);
            return {
                id,
                externalId: externalIds.get(id) ?? null,
                assetId: Number(row.assetId),
                amount: (0, money_1.fromCents)((0, money_1.toCents)(String(row.amount))),
                updateType: row.updateType,
                postedOn: row.postedOn,
                note: row.note ?? null,
                counterAccount: briefs.get(Number(row.counterAccountId)) ?? null,
                createdAt: (0, TradePaymentViews_service_1.toIso)(row.createdAt),
            };
        });
    }
    async rowOrThrow(assetId) {
        const row = Number.isInteger(assetId)
            ? await this.tenantKnex()(ASSETS_TABLE).where({ id: assetId }).first()
            : null;
        if (!row) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.FIXED_ASSET_NOT_FOUND, 'The fixed asset was not found.', { assetId }, common_1.HttpStatus.NOT_FOUND);
        }
        return row;
    }
};
exports.LedgerFixedAssetsService = LedgerFixedAssetsService;
exports.LedgerFixedAssetsService = LedgerFixedAssetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtMarkedAccounts_service_1.ExtMarkedAccountsService,
        ExtLock_service_1.ExtLockService,
        LedgerPostings_service_1.LedgerPostingsService,
        OpeningEntries_service_1.OpeningEntriesService])
], LedgerFixedAssetsService);
//# sourceMappingURL=LedgerFixedAssets.service.js.map