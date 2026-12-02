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
exports.CreateTrackingCategoryService = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const ServiceError_1 = require("../../Items/ServiceError");
const TrackingCategory_1 = require("../models/TrackingCategory");
const TrackingCategoryTransformer_1 = require("../queries/TrackingCategoryTransformer");
const CommandTrackingCategoryValidator_service_1 = require("./CommandTrackingCategoryValidator.service");
const constants_1 = require("../constants");
const utils_1 = require("../utils");
let CreateTrackingCategoryService = class CreateTrackingCategoryService {
    constructor(transformer, validator, trackingCategoryModel) {
        this.transformer = transformer;
        this.validator = validator;
        this.trackingCategoryModel = trackingCategoryModel;
        this.createTrackingCategory = async (dto) => {
            const name = dto.name.trim();
            const options = (dto.options ?? []).map((option) => ({
                name: option.name.trim(),
                active: option.active ?? true,
            }));
            if (!name) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_TRACKING_CATEGORY_NAME);
            }
            await this.validator.validateNameUnique(name);
            this.validator.validateOptionsUnique(options);
            const category = await this.trackingCategoryModel()
                .query()
                .insertGraphAndFetch({
                name,
                description: dto.description?.trim() || null,
                active: dto.active ?? true,
                modules: (0, utils_1.normalizeTrackingCategoryModules)(dto.modules),
                options,
            });
            return this.transformer.transform(category, new TrackingCategoryTransformer_1.TrackingCategoryTransformer());
        };
    }
};
exports.CreateTrackingCategoryService = CreateTrackingCategoryService;
exports.CreateTrackingCategoryService = CreateTrackingCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(TrackingCategory_1.TrackingCategory.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator, Function])
], CreateTrackingCategoryService);
//# sourceMappingURL=CreateTrackingCategory.service.js.map