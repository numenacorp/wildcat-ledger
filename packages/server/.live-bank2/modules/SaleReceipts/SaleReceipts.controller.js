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
exports.SaleReceiptsController = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptApplication_service_1 = require("./SaleReceiptApplication.service");
const swagger_1 = require("@nestjs/swagger");
const SaleReceipt_dto_1 = require("./dtos/SaleReceipt.dto");
const GetSaleReceiptsQuery_dto_1 = require("./dtos/GetSaleReceiptsQuery.dto");
const accept_type_1 = require("../../constants/accept-type");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const SaleReceipts_types_1 = require("./types/SaleReceipts.types");
const SaleReceiptResponse_dto_1 = require("./dtos/SaleReceiptResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const SaleReceiptState_dto_1 = require("./dtos/SaleReceiptState.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const SaleReceiptHtmlResponse_dto_1 = require("./dtos/SaleReceiptHtmlResponse.dto");
const SmsNotificationDetailsResponse_dto_1 = require("../../common/dtos/SmsNotificationDetailsResponse.dto");
const SmsNotificationsFeatureGuard_1 = require("../SMS/SmsNotificationsFeatureGuard");
let SaleReceiptsController = class SaleReceiptsController {
    constructor(saleReceiptApplication) {
        this.saleReceiptApplication = saleReceiptApplication;
    }
    validateBulkDeleteSaleReceipts(bulkDeleteDto) {
        return this.saleReceiptApplication.validateBulkDeleteSaleReceipts(bulkDeleteDto.ids);
    }
    bulkDeleteSaleReceipts(bulkDeleteDto) {
        return this.saleReceiptApplication.bulkDeleteSaleReceipts(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    createSaleReceipt(saleReceiptDTO) {
        return this.saleReceiptApplication.createSaleReceipt(saleReceiptDTO);
    }
    sendSaleReceiptMail(id, messageOpts) {
        return this.saleReceiptApplication.sendSaleReceiptMail(id, messageOpts);
    }
    getSaleReceiptState() {
        return this.saleReceiptApplication.getSaleReceiptState();
    }
    getSaleReceiptMail(id) {
        return this.saleReceiptApplication.getSaleReceiptMail(id);
    }
    notifySaleReceiptBySms(id) {
        return this.saleReceiptApplication.notifySaleReceiptBySms(id);
    }
    getSaleReceiptSmsDetails(id) {
        return this.saleReceiptApplication.getSaleReceiptSmsDetails(id);
    }
    editSaleReceipt(id, saleReceiptDTO) {
        return this.saleReceiptApplication.editSaleReceipt(id, saleReceiptDTO);
    }
    async getSaleReceipt(id, acceptHeader, res) {
        if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const [pdfContent] = await this.saleReceiptApplication.getSaleReceiptPdf(id);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationTextHtml)) {
            const htmlContent = await this.saleReceiptApplication.getSaleReceiptHtml(id);
            return { htmlContent };
        }
        else {
            return this.saleReceiptApplication.getSaleReceipt(id);
        }
    }
    getSaleReceipts(filterDTO) {
        return this.saleReceiptApplication.getSaleReceipts(filterDTO);
    }
    deleteSaleReceipt(id) {
        return this.saleReceiptApplication.deleteSaleReceipt(id);
    }
    closeSaleReceipt(id) {
        return this.saleReceiptApplication.closeSaleReceipt(id);
    }
};
exports.SaleReceiptsController = SaleReceiptsController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which sale receipts can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable sale receipts.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleReceiptsController.prototype, "validateBulkDeleteSaleReceipts", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple sale receipts.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale receipts deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleReceiptsController.prototype, "bulkDeleteSaleReceipts", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new sale receipt.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaleReceipt_dto_1.CreateSaleReceiptDto]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "createSaleReceipt", null);
__decorate([
    (0, common_1.Post)(':id/mail'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Send the sale receipt mail.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "sendSaleReceiptMail", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale receipt state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale receipt has been retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(SaleReceiptState_dto_1.SaleReceiptStateResponseDto),
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "getSaleReceiptState", null);
__decorate([
    (0, common_1.Get)(':id/mail'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale receipt mail.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "getSaleReceiptMail", null);
__decorate([
    (0, common_1.Post)(':id/notify-by-sms'),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard, SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleReceipts_types_1.SaleReceiptAction.NotifyBySms, Roles_types_1.AbilitySubject.SaleReceipt),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Notify the given sale receipt by SMS.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale receipt has been notified by SMS.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "notifySaleReceiptBySms", null);
__decorate([
    (0, common_1.Get)(':id/sms-details'),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard, SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleReceipts_types_1.SaleReceiptAction.View, Roles_types_1.AbilitySubject.SaleReceipt),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale receipt SMS details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale receipt SMS details have been retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto) },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "getSaleReceiptSmsDetails", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given sale receipt.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SaleReceipt_dto_1.EditSaleReceiptDto]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "editSaleReceipt", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale receipt details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale receipt details have been successfully retrieved.',
        content: {
            'application/json': {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SaleReceiptResponse_dto_1.SaleReceiptResponseDto) },
            },
            'application/json+html': {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SaleReceiptHtmlResponse_dto_1.SaleReceiptHtmlContentResponseDto) },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale receipt not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Headers)('accept')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, Object]),
    __metadata("design:returntype", Promise)
], SaleReceiptsController.prototype, "getSaleReceipt", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale receipts paginated list' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: '',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(SaleReceiptResponse_dto_1.SaleReceiptResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetSaleReceiptsQuery_dto_1.GetSaleReceiptsQueryDto]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "getSaleReceipts", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given sale receipt.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "deleteSaleReceipt", null);
__decorate([
    (0, common_1.Post)(':id/close'),
    (0, swagger_1.ApiOperation)({ summary: 'Close the given sale receipt.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale receipt id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleReceiptsController.prototype, "closeSaleReceipt", null);
exports.SaleReceiptsController = SaleReceiptsController = __decorate([
    (0, common_1.Controller)('sale-receipts'),
    (0, swagger_1.ApiTags)('Sale Receipts'),
    (0, swagger_1.ApiExtraModels)(SaleReceiptResponse_dto_1.SaleReceiptResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(SaleReceiptState_dto_1.SaleReceiptStateResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, swagger_1.ApiExtraModels)(SaleReceiptHtmlResponse_dto_1.SaleReceiptHtmlContentResponseDto),
    (0, swagger_1.ApiExtraModels)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto),
    __metadata("design:paramtypes", [SaleReceiptApplication_service_1.SaleReceiptApplication])
], SaleReceiptsController);
//# sourceMappingURL=SaleReceipts.controller.js.map