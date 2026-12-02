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
exports.ExtTrackingService = void 0;
const tracking_constants_1 = require("./tracking.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const CreateTrackingCategory_service_1 = require("../../TrackingCategories/commands/CreateTrackingCategory.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const dbErrors_1 = require("../common/dbErrors");
const chunks_1 = require("../common/chunks");
let ExtTrackingService = class ExtTrackingService {
    constructor(tenantKnex, locator) {
        this.tenantKnex = tenantKnex;
        this.locator = locator;
    }
    async carriedBy(lineKind, recordId) {
        const lines = await this.tenantKnex()('ext_lines')
            .where({ kind: lineKind, recordId })
            .select('id');
        const links = await this.ofLines(lines.map((line) => Number(line.id)));
        return [...links.values()]
            .flat()
            .map(({ category, option }) => ({ category, option }));
    }
    async resolve(inputs, carried = []) {
        const resolved = new Map();
        const knex = this.tenantKnex();
        const kept = new Set(carried.map((input) => this.key(input)));
        for (const input of inputs) {
            const key = this.key(input);
            if (resolved.has(key))
                continue;
            const { category, option } = input;
            const categoryRow = await knex('tracking_categories')
                .where({ name: category })
                .first();
            if (!categoryRow) {
                throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.UNKNOWN_CATEGORY, `There is no tracking category "${category}". Make it before a write names it.`, { category });
            }
            const categoryId = Number(categoryRow.id);
            const optionRow = await knex('tracking_category_options')
                .where({ categoryId, name: option })
                .first();
            if (!optionRow) {
                throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.UNKNOWN_OPTION, `The tracking category "${category}" has no option "${option}". Make it before a write names it.`, { category, option });
            }
            if (!optionRow.active && !kept.has(key)) {
                throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.OPTION_ARCHIVED, `The option "${option}" of the tracking category "${category}" is archived and takes no new line.`, { category, option });
            }
            resolved.set(key, { categoryId, optionId: Number(optionRow.id) });
        }
        return resolved;
    }
    key(input) {
        return JSON.stringify([input.category, input.option]);
    }
    async ofLines(lineIds, trx) {
        const found = new Map();
        if (lineIds.length === 0)
            return found;
        const rows = await (0, chunks_1.inChunks)(lineIds, (run) => (trx ?? this.tenantKnex())('ext_tracking_links as l')
            .join('tracking_categories as c', 'c.id', 'l.category_id')
            .join('tracking_category_options as o', 'o.id', 'l.option_id')
            .leftJoin('ext_tracking_option_names as n', 'n.option_id', 'o.id')
            .whereIn('l.line_id', run)
            .orderBy('l.id')
            .select('l.id as id', 'l.line_id as lineId', 'l.category_id as categoryId', 'l.option_id as optionId', 'c.name as category', 'o.name as option', 'n.name as optionName'));
        rows.forEach((row) => {
            const lineId = Number(row.lineId);
            found.set(lineId, [
                ...(found.get(lineId) ?? []),
                {
                    id: Number(row.id),
                    category: row.category,
                    option: row.option,
                    optionName: row.optionName ?? row.option,
                    categoryId: Number(row.categoryId),
                    optionId: Number(row.optionId),
                },
            ]);
        });
        return found;
    }
    async setLineLinks(lineId, assignments, trx) {
        const wanted = new Map();
        assignments.forEach((a) => wanted.set(a.categoryId, a.optionId));
        const existing = await trx('ext_tracking_links').where({ lineId });
        const seen = new Set();
        for (const link of existing) {
            const categoryId = Number(link.categoryId);
            const optionId = wanted.get(categoryId);
            if (optionId === undefined || seen.has(categoryId)) {
                await trx('ext_tracking_links').where({ id: link.id }).delete();
                continue;
            }
            seen.add(categoryId);
            if (Number(link.optionId) !== optionId) {
                await trx('ext_tracking_links')
                    .where({ id: link.id })
                    .update({ optionId });
            }
        }
        const added = [...wanted]
            .filter(([categoryId]) => !seen.has(categoryId))
            .map(([categoryId, optionId]) => ({ lineId, categoryId, optionId }));
        if (added.length > 0)
            await trx('ext_tracking_links').insert(added);
    }
    async syncJournalLinks(lines, trx) {
        const entryIds = lines
            .map((line) => line.entryId)
            .filter((id) => id !== null);
        const rows = await (0, chunks_1.inChunks)(entryIds, (run) => trx('manual_journal_entry_tracking_categories').whereIn('manualJournalEntryId', run));
        for (const line of lines) {
            await this.setLineLinks(line.id, rows
                .filter((row) => Number(row.manualJournalEntryId) === line.entryId)
                .map((row) => ({
                categoryId: Number(row.categoryId),
                optionId: Number(row.optionId),
            })), trx);
        }
    }
    async removeLineLinks(lineIds, trx) {
        if (lineIds.length === 0)
            return;
        await (0, chunks_1.inChunks)(lineIds, (run) => trx('ext_tracking_links')
            .whereIn('lineId', run)
            .delete()
            .then(() => []));
    }
    async ensureCategory(name) {
        const existing = await this.tenantKnex()('tracking_categories')
            .where({ name })
            .first();
        if (existing)
            return Number(existing.id);
        const createCategory = await this.locator.resolve(CreateTrackingCategory_service_1.CreateTrackingCategoryService);
        try {
            const created = await createCategory.createTrackingCategory({
                name,
                options: [],
            });
            return Number(created.id);
        }
        catch (error) {
            const raced = await this.tenantKnex()('tracking_categories')
                .where({ name })
                .first();
            if (raced)
                return Number(raced.id);
            throw error;
        }
    }
    async ensureOption(categoryId, name, displayName) {
        return (await this.ensureOptionRow(categoryId, name, displayName)).id;
    }
    async ensureOptionRow(categoryId, name, displayName) {
        const knex = this.tenantKnex();
        const find = () => knex('tracking_category_options').where({ categoryId, name }).first();
        const existing = await find();
        if (existing)
            return { id: Number(existing.id), created: false };
        try {
            const [id] = await knex('tracking_category_options').insert({
                categoryId,
                name,
                active: true,
                createdAt: knex.fn.now(),
                updatedAt: knex.fn.now(),
            });
            if (displayName && displayName !== name) {
                await knex('ext_tracking_option_names').insert({
                    optionId: id,
                    name: displayName,
                });
            }
            return { id: Number(id), created: true };
        }
        catch (error) {
            if (!(0, dbErrors_1.isDuplicateKey)(error))
                throw error;
            return { id: Number((await find()).id), created: false };
        }
    }
};
exports.ExtTrackingService = ExtTrackingService;
exports.ExtTrackingService = ExtTrackingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtServiceLocator_service_1.ExtServiceLocator])
], ExtTrackingService);
//# sourceMappingURL=ExtTracking.service.js.map