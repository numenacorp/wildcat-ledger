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
exports.CommandTrackingCategoryValidator = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const ServiceError_1 = require("../../Items/ServiceError");
const AccountTransactionTrackingCategory_1 = require("../models/AccountTransactionTrackingCategory");
const ManualJournalEntryTrackingCategory_1 = require("../models/ManualJournalEntryTrackingCategory");
const TrackingCategory_1 = require("../models/TrackingCategory");
const TrackingCategoryOption_1 = require("../models/TrackingCategoryOption");
const constants_1 = require("../constants");
const utils_1 = require("../utils");
const TrackingCategory_types_1 = require("../types/TrackingCategory.types");
let CommandTrackingCategoryValidator = class CommandTrackingCategoryValidator {
    constructor(trackingCategoryModel, trackingCategoryOptionModel, manualJournalEntryTrackingCategoryModel, accountTransactionTrackingCategoryModel) {
        this.trackingCategoryModel = trackingCategoryModel;
        this.trackingCategoryOptionModel = trackingCategoryOptionModel;
        this.manualJournalEntryTrackingCategoryModel = manualJournalEntryTrackingCategoryModel;
        this.accountTransactionTrackingCategoryModel = accountTransactionTrackingCategoryModel;
    }
    async validateNameUnique(name, exceptCategoryId) {
        const category = await this.trackingCategoryModel()
            .query()
            .onBuild((query) => {
            query.findOne('name', name);
            if (exceptCategoryId) {
                query.whereNot('id', exceptCategoryId);
            }
        });
        if (category) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_NAME_EXISTS);
        }
    }
    validateOptionsUnique(options) {
        const normalizedNames = new Set();
        options.forEach((option) => {
            const name = option.name.trim().toLowerCase();
            if (!name) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_TRACKING_CATEGORY_OPTION_NAME);
            }
            if (normalizedNames.has(name)) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_OPTION_NAME_EXISTS);
            }
            normalizedNames.add(name);
        });
    }
    async validateOptionIdsBelongToCategory(categoryId, optionIds) {
        const ids = (0, lodash_1.uniq)(optionIds);
        if (ids.length !== optionIds.length) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_OPTION_NOT_FOUND);
        }
        if (ids.length === 0) {
            return;
        }
        const optionsCount = await this.trackingCategoryOptionModel()
            .query()
            .where('categoryId', categoryId)
            .whereIn('id', ids)
            .resultSize();
        if (optionsCount !== ids.length) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_OPTION_NOT_FOUND);
        }
    }
    async validateCategoryNotInUse(categoryId) {
        const [journalAssignment, transactionAssignment] = await Promise.all([
            this.manualJournalEntryTrackingCategoryModel()
                .query()
                .where('categoryId', categoryId)
                .first(),
            this.accountTransactionTrackingCategoryModel()
                .query()
                .where('categoryId', categoryId)
                .first(),
        ]);
        if (journalAssignment || transactionAssignment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_HAS_ASSIGNMENTS);
        }
    }
    async validateOptionsNotInUse(optionIds) {
        const ids = (0, lodash_1.uniq)(optionIds);
        if (ids.length === 0) {
            return;
        }
        const [journalAssignment, transactionAssignment] = await Promise.all([
            this.manualJournalEntryTrackingCategoryModel()
                .query()
                .whereIn('optionId', ids)
                .first(),
            this.accountTransactionTrackingCategoryModel()
                .query()
                .whereIn('optionId', ids)
                .first(),
        ]);
        if (journalAssignment || transactionAssignment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_OPTION_HAS_ASSIGNMENTS);
        }
    }
    async validateEntries(entries, options = {}) {
        const { allowInactive = false, previousAssignments = [], previousCategoryIds = [], module = TrackingCategory_types_1.TrackingCategoryModule.ManualJournals, } = options;
        const assignments = [];
        entries.forEach((entry) => {
            const seenCategoryIds = new Set();
            (entry.trackingCategories ?? []).forEach((assignment) => {
                if (!assignment?.categoryId || !assignment?.optionId) {
                    throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_TRACKING_CATEGORY_ASSIGNMENT, undefined, { index: entry.index });
                }
                if (seenCategoryIds.has(assignment.categoryId)) {
                    throw new ServiceError_1.ServiceError(constants_1.ERRORS.DUPLICATE_TRACKING_CATEGORY_ASSIGNMENT, undefined, { index: entry.index });
                }
                seenCategoryIds.add(assignment.categoryId);
                assignments.push({ ...assignment, index: entry.index });
            });
        });
        if (assignments.length === 0) {
            return;
        }
        const categoryIds = (0, lodash_1.uniq)(assignments.map((assignment) => assignment.categoryId));
        const categories = await this.trackingCategoryModel()
            .query()
            .whereIn('id', categoryIds)
            .withGraphFetched('options');
        const categoriesMap = new Map(categories.map((category) => [category.id, category]));
        const previousAssignmentsSet = new Set(previousAssignments);
        const previousCategoryIdsSet = new Set(previousCategoryIds);
        assignments.forEach((assignment) => {
            const category = categoriesMap.get(assignment.categoryId);
            const pairKey = `${assignment.categoryId}:${assignment.optionId}`;
            if (!category) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_NOT_FOUND, undefined, {
                    categoryId: assignment.categoryId,
                    index: assignment.index,
                });
            }
            const option = (category.options ?? []).find((item) => item.id === assignment.optionId);
            if (!option) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_OPTION_MISMATCH, undefined, {
                    categoryId: assignment.categoryId,
                    optionId: assignment.optionId,
                    index: assignment.index,
                });
            }
            const isPreviouslyUsed = previousAssignmentsSet.has(pairKey);
            const isCategoryPreviouslyUsed = previousCategoryIdsSet.has(assignment.categoryId);
            if (!(0, utils_1.isTrackingCategoryAvailableForModule)(category, module) &&
                !isCategoryPreviouslyUsed) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORY_MODULE_NOT_ALLOWED, undefined, {
                    categoryId: assignment.categoryId,
                    module,
                    index: assignment.index,
                });
            }
            if (!category.active && !(allowInactive && isPreviouslyUsed)) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INACTIVE_TRACKING_CATEGORY, undefined, {
                    categoryId: assignment.categoryId,
                    index: assignment.index,
                });
            }
            if (!option.active && !(allowInactive && isPreviouslyUsed)) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INACTIVE_TRACKING_CATEGORY_OPTION, undefined, {
                    categoryId: assignment.categoryId,
                    optionId: assignment.optionId,
                    index: assignment.index,
                });
            }
        });
    }
};
exports.CommandTrackingCategoryValidator = CommandTrackingCategoryValidator;
exports.CommandTrackingCategoryValidator = CommandTrackingCategoryValidator = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TrackingCategory_1.TrackingCategory.name)),
    __param(1, (0, common_1.Inject)(TrackingCategoryOption_1.TrackingCategoryOption.name)),
    __param(2, (0, common_1.Inject)(ManualJournalEntryTrackingCategory_1.ManualJournalEntryTrackingCategory.name)),
    __param(3, (0, common_1.Inject)(AccountTransactionTrackingCategory_1.AccountTransactionTrackingCategory.name)),
    __metadata("design:paramtypes", [Function, Function, Function, Function])
], CommandTrackingCategoryValidator);
//# sourceMappingURL=CommandTrackingCategoryValidator.service.js.map