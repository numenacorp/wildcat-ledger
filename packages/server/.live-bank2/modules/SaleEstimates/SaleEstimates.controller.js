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
exports.SaleEstimatesController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const SaleEstimates_application_1 = require("./SaleEstimates.application");
const SaleEstimate_dto_1 = require("./dtos/SaleEstimate.dto");
const accept_type_1 = require("../../constants/accept-type");
const SaleEstimateResponse_dto_1 = require("./dtos/SaleEstimateResponse.dto");
const GetSaleEstimatesQuery_dto_1 = require("./dtos/GetSaleEstimatesQuery.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const SaleEstimateStateResponse_dto_1 = require("./dtos/SaleEstimateStateResponse.dto");
const SaleEstimateHtmlResponse_dto_1 = require("./dtos/SaleEstimateHtmlResponse.dto");
const SaleEstimateMailStateResponse_dto_1 = require("./dtos/SaleEstimateMailStateResponse.dto");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const SaleEstimates_types_1 = require("./types/SaleEstimates.types");
const SmsNotificationsFeatureGuard_1 = require("../SMS/SmsNotificationsFeatureGuard");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let SaleEstimatesController = class SaleEstimatesController {
    validateBulkDeleteSaleEstimates(bulkDeleteDto) {
        return this.saleEstimatesApplication.validateBulkDeleteSaleEstimates(bulkDeleteDto.ids);
    }
    bulkDeleteSaleEstimates(bulkDeleteDto) {
        return this.saleEstimatesApplication.bulkDeleteSaleEstimates(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    constructor(saleEstimatesApplication) {
        this.saleEstimatesApplication = saleEstimatesApplication;
    }
    createSaleEstimate(estimateDTO) {
        return this.saleEstimatesApplication.createSaleEstimate(estimateDTO);
    }
    editSaleEstimate(estimateId, estimateDTO) {
        return this.saleEstimatesApplication.editSaleEstimate(estimateId, estimateDTO);
    }
    deleteSaleEstimate(estimateId) {
        return this.saleEstimatesApplication.deleteSaleEstimate(estimateId);
    }
    getSaleEstimateState() {
        return this.saleEstimatesApplication.getSaleEstimateState();
    }
    getSaleEstimates(filterDTO) {
        return this.saleEstimatesApplication.getSaleEstimates(filterDTO);
    }
    deliverSaleEstimate(saleEstimateId) {
        return this.saleEstimatesApplication.deliverSaleEstimate(saleEstimateId);
    }
    approveSaleEstimate(saleEstimateId) {
        return this.saleEstimatesApplication.approveSaleEstimate(saleEstimateId);
    }
    rejectSaleEstimate(saleEstimateId) {
        return this.saleEstimatesApplication.rejectSaleEstimate(saleEstimateId);
    }
    notifySaleEstimateBySms(saleEstimateId) {
        return this.saleEstimatesApplication.notifySaleEstimateBySms(saleEstimateId);
    }
    getSaleEstimateSmsDetails(saleEstimateId) {
        return this.saleEstimatesApplication.getSaleEstimateSmsDetails(saleEstimateId);
    }
    sendSaleEstimateMail(saleEstimateId, mailOptions) {
        return this.saleEstimatesApplication.sendSaleEstimateMail(saleEstimateId, mailOptions);
    }
    getSaleEstimateMail(saleEstimateId) {
        return this.saleEstimatesApplication.getSaleEstimateMailState(saleEstimateId);
    }
    async getSaleEstimate(estimateId, acceptHeader, res) {
        const accept = acceptHeader ?? '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const [pdfContent] = await this.saleEstimatesApplication.getSaleEstimatePdf(estimateId);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationTextHtml)) {
            const htmlContent = await this.saleEstimatesApplication.getSaleEstimateHtml(estimateId);
            return { htmlContent };
        }
        else {
            return this.saleEstimatesApplication.getSaleEstimate(estimateId);
        }
    }
};
exports.SaleEstimatesController = SaleEstimatesController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Delete, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which sale estimates can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable sale estimates.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "validateBulkDeleteSaleEstimates", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Delete, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple sale estimates.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimates deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "bulkDeleteSaleEstimates", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Create, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new sale estimate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimate created successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaleEstimate_dto_1.CreateSaleEstimateDto]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "createSaleEstimate", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Edit, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given sale estimate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimate edited successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Sale estimate not found',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SaleEstimate_dto_1.EditSaleEstimateDto]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "editSaleEstimate", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Delete, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given sale estimate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimate deleted successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Sale estimate not found',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "deleteSaleEstimate", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.View, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale estimate state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimate state retrieved successfully',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(SaleEstimateStateResponse_dto_1.SaleEstiamteStateResponseDto),
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "getSaleEstimateState", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.View, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale estimates.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimates retrieved successfully',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(SaleEstimateResponse_dto_1.SaleEstimateResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetSaleEstimatesQuery_dto_1.GetSaleEstimatesQueryDto]),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "getSaleEstimates", null);
__decorate([
    (0, common_1.Post)(':id/deliver'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Edit, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Deliver the given sale estimate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale estimate delivered successfully',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "deliverSaleEstimate", null);
__decorate([
    (0, common_1.Put)(':id/approve'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Edit, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Approve the given sale estimate.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "approveSaleEstimate", null);
__decorate([
    (0, common_1.Put)(':id/reject'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Edit, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Reject the given sale estimate.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "rejectSaleEstimate", null);
__decorate([
    (0, common_1.Post)(':id/notify-sms'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.NotifyBySms, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Notify the given sale estimate by SMS.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "notifySaleEstimateBySms", null);
__decorate([
    (0, common_1.Get)(':id/sms-details'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.View, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale estimate SMS details.' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "getSaleEstimateSmsDetails", null);
__decorate([
    (0, common_1.Post)(':id/mail'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.Edit, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Send the given sale estimate by mail.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "sendSaleEstimateMail", null);
__decorate([
    (0, common_1.Get)(':id/mail'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.View, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale estimate mail state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Retrieves the sale estimate mail state.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SaleEstimateMailStateResponse_dto_1.SaleEstimateMailStateResponseDto) },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleEstimatesController.prototype, "getSaleEstimateMail", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleEstimates_types_1.SaleEstimateAction.View, Roles_types_1.AbilitySubject.SaleEstimate),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the sale estimate details.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale estimate details have been successfully retrieved.',
        content: {
            'application/json': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(SaleEstimateResponse_dto_1.SaleEstimateResponseDto),
                },
            },
            'application/json+html': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(SaleEstimateHtmlResponse_dto_1.SaleEstimateHtmlContentResponseDto),
                },
            },
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale estimate id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Headers)('accept')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, Object]),
    __metadata("design:returntype", Promise)
], SaleEstimatesController.prototype, "getSaleEstimate", null);
exports.SaleEstimatesController = SaleEstimatesController = __decorate([
    (0, common_1.Controller)('sale-estimates'),
    (0, swagger_1.ApiTags)('Sale Estimates'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.SaleEstimates),
    (0, swagger_1.ApiExtraModels)(SaleEstimateResponse_dto_1.SaleEstimateResponseDto, PaginatedResults_dto_1.PaginatedResponseDto, SaleEstimateStateResponse_dto_1.SaleEstiamteStateResponseDto, SaleEstimateHtmlResponse_dto_1.SaleEstimateHtmlContentResponseDto, BulkDelete_dto_1.ValidateBulkDeleteResponseDto, SaleEstimateMailStateResponse_dto_1.SaleEstimateMailStateResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [SaleEstimates_application_1.SaleEstimatesApplication])
], SaleEstimatesController);
//# sourceMappingURL=SaleEstimates.controller.js.map