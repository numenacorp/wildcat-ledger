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
exports.ExtPartiesService = void 0;
const crypto_1 = require("crypto");
const versions_1 = require("../common/versions");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const CreateVendor_service_1 = require("../../Vendors/commands/CreateVendor.service");
const CreateCustomer_service_1 = require("../../Customers/commands/CreateCustomer.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const trade_constants_1 = require("./trade.constants");
const TABLE = 'ext_parties';
const FIELDS = [
    'companyName',
    'individualName',
    'email',
    'mobilePhone',
    'officePhone',
    'addressString',
    'notes',
];
let ExtPartiesService = class ExtPartiesService {
    constructor(tenantKnex, cls, uow, externalIds, locator, workspaces) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.uow = uow;
        this.externalIds = externalIds;
        this.locator = locator;
        this.workspaces = workspaces;
    }
    async create(kind, fields) {
        const { recordId, created, replayed } = await this.externalIds.createOnce({
            kind,
            externalId: fields.externalId,
            body: fields,
            describe: async (id) => ({
                state: 'live',
                version: (await this.get(kind, id)).version,
            }),
            create: (trx) => this.createInTransaction(kind, fields, trx),
            read: async (id) => id,
        });
        return { party: await this.get(kind, recordId), created, replayed };
    }
    async update(kind, partyId, fields) {
        await this.get(kind, partyId);
        const version = (0, versions_1.requireVersion)(fields.version);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await (0, versions_1.raiseVersion)(trx, TABLE, { contactId: partyId, kind }, version);
            await trx(TABLE)
                .where({ contactId: partyId, kind })
                .update({ ...this.columns(fields), updatedAt: trx.fn.now() });
            const { version: _version, ...held } = fields;
            await this.externalIds.rehash(kind, partyId, (externalId) => ({ ...held, externalId }), trx);
        }), () => this.get(kind, partyId));
        return this.get(kind, partyId);
    }
    async ensure(kind, externalId, trx) {
        try {
            const { recordId } = await this.externalIds.createOnce({
                kind,
                externalId,
                anyBody: true,
                create: (innerTrx) => this.createInTransaction(kind, {}, innerTrx),
                read: async (id) => id,
                trx,
            });
            return recordId;
        }
        catch (error) {
            if (!(error instanceof ServiceError_1.ServiceError) ||
                error.errorType !== LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE) {
                throw error;
            }
            const winnerId = await this.externalIds.findRecordId(kind, externalId, trx);
            if (winnerId === null)
                throw error;
            return winnerId;
        }
    }
    findByExternalId(kind, externalId, trx) {
        return this.externalIds.findRecordId(kind, externalId, trx);
    }
    async get(kind, partyId, trx) {
        const party = Number.isInteger(partyId)
            ? (await this.views(kind, [partyId], trx)).get(partyId)
            : undefined;
        if (!party)
            this.notFound(kind, { id: partyId });
        return party;
    }
    notFound(kind, named) {
        const vendor = kind === LedgerExt_constants_1.ExtRecordKind.Vendor;
        throw new ServiceError_1.ServiceError(vendor ? trade_constants_1.TRADE_ERRORS.VENDOR_NOT_FOUND : trade_constants_1.TRADE_ERRORS.CUSTOMER_NOT_FOUND, `The ${vendor ? 'vendor' : 'customer'} was not found.`, {
            ...(named.id !== undefined
                ? { [vendor ? 'vendorId' : 'customerId']: named.id }
                : {}),
            ...(named.externalId !== undefined
                ? { externalId: named.externalId }
                : {}),
        }, common_1.HttpStatus.NOT_FOUND);
    }
    async list(kind, query) {
        const page = Math.max(1, Number(query.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(query.pageSize) || 50), 200);
        const knex = this.tenantKnex();
        const [{ total }] = await knex(TABLE).where({ kind }).count({ total: '*' });
        const rows = await knex(TABLE)
            .where({ kind })
            .orderBy('contactId')
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('contactId');
        const ids = rows.map((row) => Number(row.contactId));
        const views = await this.views(kind, ids);
        return {
            data: ids.map((id) => views.get(id)),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async views(kind, partyIds, trx) {
        const ids = [...new Set(partyIds)];
        const views = new Map();
        if (ids.length === 0)
            return views;
        const [rows, externalIds] = await Promise.all([
            (trx ?? this.tenantKnex())(TABLE)
                .where({ kind })
                .whereIn('contactId', ids),
            this.externalIds.findExternalIds(kind, ids, trx),
        ]);
        rows.forEach((row) => {
            const id = Number(row.contactId);
            views.set(id, {
                id,
                externalId: externalIds.get(id) ?? null,
                companyName: row.companyName ?? null,
                individualName: row.individualName ?? null,
                email: row.email ?? null,
                mobilePhone: row.mobilePhone ?? null,
                officePhone: row.officePhone ?? null,
                addressString: row.addressString ?? null,
                notes: row.notes ?? null,
                active: true,
                version: Number(row.version),
            });
        });
        return views;
    }
    async kindsOf(contactIds) {
        const kinds = new Map();
        if (contactIds.length === 0)
            return kinds;
        const rows = await this.tenantKnex()(TABLE)
            .whereIn('contactId', contactIds)
            .select('contactId', 'kind');
        rows.forEach((row) => kinds.set(Number(row.contactId), row.kind));
        return kinds;
    }
    async createInTransaction(kind, fields, trx) {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        const token = (0, crypto_1.randomBytes)(6).toString('hex');
        let contact;
        if (kind === LedgerExt_constants_1.ExtRecordKind.Vendor) {
            const createVendor = await this.locator.resolve(CreateVendor_service_1.CreateVendorService);
            contact = await createVendor.createVendor({
                displayName: `Vendor ${token}`,
                currencyCode: workspace?.baseCurrency,
            }, trx);
        }
        else {
            const createCustomer = await this.locator.resolve(CreateCustomer_service_1.CreateCustomer);
            contact = await createCustomer.createCustomer({
                customerType: 'business',
                displayName: `Customer ${token}`,
                currencyCode: workspace?.baseCurrency,
            }, trx);
        }
        await trx(TABLE).insert({
            contactId: contact.id,
            kind,
            ...this.columns(fields),
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
        return contact.id;
    }
    columns(fields) {
        return Object.fromEntries(FIELDS.map((field) => [field, fields[field] ?? null]));
    }
};
exports.ExtPartiesService = ExtPartiesService;
exports.ExtPartiesService = ExtPartiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        LedgerWorkspaces_service_1.LedgerWorkspacesService])
], ExtPartiesService);
//# sourceMappingURL=ExtParties.service.js.map