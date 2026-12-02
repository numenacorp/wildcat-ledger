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
exports.TrackingCategoriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const TrackingCategoriesApplication_service_1 = require("./TrackingCategoriesApplication.service");
const TrackingCategory_dto_1 = require("./dtos/TrackingCategory.dto");
const TrackingCategoryResponse_dto_1 = require("./dtos/TrackingCategoryResponse.dto");
const TrackingCategoriesFeatureGuard_1 = require("./TrackingCategoriesFeatureGuard");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let TrackingCategoriesController = class TrackingCategoriesController {
    constructor(trackingCategoriesApplication) {
        this.trackingCategoriesApplication = trackingCategoriesApplication;
    }
    getTrackingCategories() {
        return this.trackingCategoriesApplication.getTrackingCategories();
    }
    getTrackingCategory(categoryId) {
        return this.trackingCategoriesApplication.getTrackingCategory(Number(categoryId));
    }
    createTrackingCategory(dto) {
        return this.trackingCategoriesApplication.createTrackingCategory(dto);
    }
    editTrackingCategory(categoryId, dto) {
        return this.trackingCategoriesApplication.editTrackingCategory(Number(categoryId), dto);
    }
    deleteTrackingCategory(categoryId) {
        return this.trackingCategoriesApplication.deleteTrackingCategory(Number(categoryId));
    }
};
exports.TrackingCategoriesController = TrackingCategoriesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves all tracking categories.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tracking categories have been successfully retrieved.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(TrackingCategoryResponse_dto_1.TrackingCategoryResponseDto),
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrackingCategoriesController.prototype, "getTrackingCategories", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the tracking category details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tracking category details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TrackingCategoryResponse_dto_1.TrackingCategoryResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The tracking category not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The tracking category id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TrackingCategoriesController.prototype, "getTrackingCategory", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Creates a new tracking category.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The tracking category has been successfully created.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TrackingCategoryResponse_dto_1.TrackingCategoryResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TrackingCategory_dto_1.CreateTrackingCategoryDto]),
    __metadata("design:returntype", void 0)
], TrackingCategoriesController.prototype, "createTrackingCategory", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edits the given tracking category.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tracking category has been successfully updated.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TrackingCategoryResponse_dto_1.TrackingCategoryResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The tracking category not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The tracking category id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, TrackingCategory_dto_1.EditTrackingCategoryDto]),
    __metadata("design:returntype", void 0)
], TrackingCategoriesController.prototype, "editTrackingCategory", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes the given tracking category.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tracking category has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The tracking category not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The tracking category id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TrackingCategoriesController.prototype, "deleteTrackingCategory", null);
exports.TrackingCategoriesController = TrackingCategoriesController = __decorate([
    (0, common_1.Controller)('tracking-categories'),
    (0, swagger_1.ApiTags)('Tracking Categories'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.TrackingCategories),
    (0, swagger_1.ApiExtraModels)(TrackingCategoryResponse_dto_1.TrackingCategoryResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(TrackingCategoriesFeatureGuard_1.TrackingCategoriesFeatureGuard),
    __metadata("design:paramtypes", [TrackingCategoriesApplication_service_1.TrackingCategoriesApplication])
], TrackingCategoriesController);
//# sourceMappingURL=TrackingCategories.controller.js.map