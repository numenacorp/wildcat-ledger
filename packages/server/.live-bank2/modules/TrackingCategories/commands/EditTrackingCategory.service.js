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
exports.EditTrackingCategoryService = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const ServiceError_1 = require("../../Items/ServiceError");
const TrackingCategory_1 = require("../models/TrackingCategory");
const TrackingCategoryTransformer_1 = require("../queries/TrackingCategoryTransformer");
const CommandTrackingCategoryValidator_service_1 = require("./CommandTrackingCategoryValidator.service");
const constants_1 = require("../constants");
const utils_1 = require("../utils");
let EditTrackingCategoryService = class EditTrackingCategoryService {
    constructor(transformer, validator, trackingCategoryModel) {
        this.transformer = transformer;
        this.validator = validator;
        this.trackingCategoryModel = trackingCategoryModel;
        this.editTrackingCategory = async (categoryId, dto) => {
            const oldCategory = await this.trackingCategoryModel()
                .query()
                .findById(categoryId)
                .withGraphFetched('options')
                .throwIfNotFound();
            let options = null;
            if (dto.name !== undefined) {
                const name = dto.name.trim();
                if (!name) {
                    throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_TRACKING_CATEGORY_NAME);
                }
                await this.validator.validateNameUnique(name, categoryId);
            }
            if (dto.options !== undefined) {
                options = dto.options.map((option) => ({
                    ...(option.id ? { id: option.id } : {}),
                    name: option.name.trim(),
                    active: option.active ?? true,
                }));
                this.validator.validateOptionsUnique(options);
                const optionIds = options
                    .filter((option) => option.id)
                    .map((option) => option.id);
                await this.validator.validateOptionIdsBelongToCategory(categoryId, optionIds);
                const incomingOptionIds = new Set(optionIds);
                const removedOptionIds = (oldCategory.options ?? [])
                    .filter((option) => !incomingOptionIds.has(option.id))
                    .map((option) => option.id);
                await this.validator.validateOptionsNotInUse(removedOptionIds);
            }
            const updatedCategory = await this.trackingCategoryModel()
                .query()
                .upsertGraphAndFetch({
                id: categoryId,
                ...(dto.name !== undefined ? { name: dto.name.trim() } : {}),
                ...(dto.description !== undefined
                    ? { description: dto.description?.trim() || null }
                    : {}),
                ...(dto.active !== undefined ? { active: dto.active } : {}),
                ...(dto.modules !== undefined
                    ? { modules: (0, utils_1.normalizeTrackingCategoryModules)(dto.modules) }
                    : {}),
                ...(options !== null ? { options } : {}),
            });
            return this.transformer.transform(updatedCategory, new TrackingCategoryTransformer_1.TrackingCategoryTransformer());
        };
    }
};
exports.EditTrackingCategoryService = EditTrackingCategoryService;
exports.EditTrackingCategoryService = EditTrackingCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(TrackingCategory_1.TrackingCategory.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator, Function])
], EditTrackingCategoryService);
//# sourceMappingURL=EditTrackingCategory.service.js.map