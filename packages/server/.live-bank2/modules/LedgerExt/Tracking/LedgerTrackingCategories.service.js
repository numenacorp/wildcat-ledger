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
exports.LedgerTrackingCategoriesService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const TradePaymentViews_service_1 = require("../Trade/TradePaymentViews.service");
const ExtTracking_service_1 = require("./ExtTracking.service");
const tracking_constants_1 = require("./tracking.constants");
let LedgerTrackingCategoriesService = class LedgerTrackingCategoriesService {
    constructor(tenantKnex, tracking) {
        this.tenantKnex = tenantKnex;
        this.tracking = tracking;
    }
    async list() {
        return this.views(await this.tenantKnex()('tracking_categories'));
    }
    async get(categoryId) {
        const row = Number.isInteger(categoryId)
            ? await this.tenantKnex()('tracking_categories')
                .where({ id: categoryId })
                .first()
            : null;
        if (!row)
            throw this.categoryNotFound({ categoryId });
        return (await this.views([row]))[0];
    }
    async getByName(name) {
        const row = await this.tenantKnex()('tracking_categories')
            .where({ name })
            .first();
        if (!row)
            throw this.categoryNotFound({ name });
        return (await this.views([row]))[0];
    }
    async create(dto) {
        const knex = this.tenantKnex();
        const existing = await knex('tracking_categories')
            .where({ name: dto.name })
            .first();
        const categoryId = await this.tracking.ensureCategory(dto.name);
        if (dto.displayName) {
            await knex('ext_tracking_category_names')
                .insert({ categoryId, name: dto.displayName })
                .onConflict('categoryId')
                .merge();
        }
        for (const option of dto.options ?? []) {
            await this.tracking.ensureOption(categoryId, option.name, option.displayName);
        }
        return { category: await this.get(categoryId), created: !existing };
    }
    async addOption(categoryId, dto) {
        await this.get(categoryId);
        const { id, created } = await this.tracking.ensureOptionRow(categoryId, dto.name, dto.displayName);
        const category = await this.get(categoryId);
        return {
            option: {
                category: category.name,
                ...category.options.find((option) => option.id === id),
            },
            created,
        };
    }
    async updateOption(categoryId, optionId, changes) {
        const knex = this.tenantKnex();
        await this.get(categoryId);
        const option = Number.isInteger(optionId)
            ? await knex('tracking_category_options')
                .where({ id: optionId, categoryId })
                .first()
            : null;
        if (!option) {
            throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.OPTION_NOT_FOUND, 'The tracking option was not found.', { categoryId, optionId }, common_1.HttpStatus.NOT_FOUND);
        }
        if (changes.displayName !== undefined) {
            await knex('ext_tracking_option_names')
                .insert({ optionId, name: changes.displayName })
                .onConflict('optionId')
                .merge();
        }
        if (changes.active !== undefined) {
            await knex('tracking_category_options')
                .where({ id: optionId })
                .update({ active: changes.active, updatedAt: knex.fn.now() });
        }
        const category = await this.get(categoryId);
        return {
            category: category.name,
            ...category.options.find((o) => o.id === optionId),
        };
    }
    async views(categories) {
        if (categories.length === 0)
            return [];
        const knex = this.tenantKnex();
        const ids = categories.map((category) => Number(category.id));
        const [names, options] = await Promise.all([
            knex('ext_tracking_category_names').whereIn('categoryId', ids),
            knex('tracking_category_options as o')
                .leftJoin('ext_tracking_option_names as n', 'n.option_id', 'o.id')
                .whereIn('o.category_id', ids)
                .orderBy('o.id')
                .select('o.id as id', 'o.category_id as categoryId', 'o.name as name', 'o.active as active', 'n.name as displayName'),
        ]);
        const nameOf = new Map(names.map((row) => [Number(row.categoryId), row.name]));
        return [...categories]
            .sort((a, b) => Number(a.id) - Number(b.id))
            .map((category) => {
            const id = Number(category.id);
            return {
                id,
                name: category.name,
                displayName: nameOf.get(id) ?? category.name,
                options: options
                    .filter((option) => Number(option.categoryId) === id)
                    .map((option) => ({
                    id: Number(option.id),
                    name: option.name,
                    displayName: option.displayName ?? option.name,
                    active: Boolean(option.active),
                })),
                createdAt: (0, TradePaymentViews_service_1.toIso)(category.createdAt),
                updatedAt: (0, TradePaymentViews_service_1.toIso)(category.updatedAt ?? category.createdAt),
            };
        });
    }
    categoryNotFound(payload) {
        return new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.CATEGORY_NOT_FOUND, 'The tracking category was not found.', payload, common_1.HttpStatus.NOT_FOUND);
    }
};
exports.LedgerTrackingCategoriesService = LedgerTrackingCategoriesService;
exports.LedgerTrackingCategoriesService = LedgerTrackingCategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtTracking_service_1.ExtTrackingService])
], LedgerTrackingCategoriesService);
//# sourceMappingURL=LedgerTrackingCategories.service.js.map