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
exports.SaleInvoicesController = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoices_application_1 = require("./SaleInvoices.application");
const swagger_1 = require("@nestjs/swagger");
const SaleInvoice_dto_1 = require("./dtos/SaleInvoice.dto");
const GetSaleInvoicesQuery_dto_1 = require("./dtos/GetSaleInvoicesQuery.dto");
const accept_type_1 = require("../../constants/accept-type");
const SaleInvoiceResponse_dto_1 = require("./dtos/SaleInvoiceResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const SaleInvoiceState_dto_1 = require("./dtos/SaleInvoiceState.dto");
const GenerateSaleInvoiceSharableLinkResponse_dto_1 = require("./dtos/GenerateSaleInvoiceSharableLinkResponse.dto");
const GenerateSaleInvoiceSharableLink_dto_1 = require("./dtos/GenerateSaleInvoiceSharableLink.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const SaleInvoice_types_1 = require("./SaleInvoice.types");
const InvoicePaymentTransactionResponse_dto_1 = require("./dtos/InvoicePaymentTransactionResponse.dto");
const SaleInvoiceHtmlResponse_dto_1 = require("./dtos/SaleInvoiceHtmlResponse.dto");
const SmsNotificationDetailsResponse_dto_1 = require("../../common/dtos/SmsNotificationDetailsResponse.dto");
const NotifySaleInvoiceBySms_dto_1 = require("./dtos/NotifySaleInvoiceBySms.dto");
const SmsNotificationsFeatureGuard_1 = require("../SMS/SmsNotificationsFeatureGuard");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let SaleInvoicesController = class SaleInvoicesController {
    constructor(saleInvoiceApplication) {
        this.saleInvoiceApplication = saleInvoiceApplication;
    }
    validateBulkDeleteSaleInvoices(bulkDeleteDto) {
        return this.saleInvoiceApplication.validateBulkDeleteSaleInvoices(bulkDeleteDto.ids);
    }
    bulkDeleteSaleInvoices(bulkDeleteDto) {
        return this.saleInvoiceApplication.bulkDeleteSaleInvoices(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    createSaleInvoice(saleInvoiceDTO) {
        return this.saleInvoiceApplication.createSaleInvoice(saleInvoiceDTO);
    }
    sendSaleInvoiceMail(id, messageDTO) {
        return this.saleInvoiceApplication.sendSaleInvoiceMail(id, messageDTO);
    }
    editSaleInvoice(id, saleInvoiceDTO) {
        return this.saleInvoiceApplication.editSaleInvoice(id, saleInvoiceDTO);
    }
    deleteSaleInvoice(id) {
        return this.saleInvoiceApplication.deleteSaleInvoice(id);
    }
    getReceivableSaleInvoices(customerId) {
        return this.saleInvoiceApplication.getReceivableSaleInvoices(customerId);
    }
    getSaleInvoiceState() {
        return this.saleInvoiceApplication.getSaleInvoiceState();
    }
    async getSaleInvoice(id, acceptHeader, res) {
        if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const [pdfContent, filename] = await this.saleInvoiceApplication.saleInvoicePdf(id);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
                'Content-Disposition': `attachment; filename="${filename}.pdf"`,
            });
            res.send(pdfContent);
        }
        else if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationTextHtml)) {
            const htmlContent = await this.saleInvoiceApplication.saleInvoiceHtml(id);
            return { htmlContent };
        }
        else {
            return this.saleInvoiceApplication.getSaleInvoice(id);
        }
    }
    getSaleInvoices(filterDTO) {
        return this.saleInvoiceApplication.getSaleInvoices(filterDTO);
    }
    deliverSaleInvoice(id) {
        return this.saleInvoiceApplication.deliverSaleInvoice(id);
    }
    writeOff(id, writeoffDTO) {
        return this.saleInvoiceApplication.writeOff(id, writeoffDTO);
    }
    cancelWrittenoff(id) {
        return this.saleInvoiceApplication.cancelWrittenoff(id);
    }
    getInvoicePayments(id) {
        return this.saleInvoiceApplication.getInvoicePayments(id);
    }
    saleInvoiceHtml(id) {
        return this.saleInvoiceApplication.saleInvoiceHtml(id);
    }
    getSaleInvoiceMailState(id) {
        return this.saleInvoiceApplication.getSaleInvoiceMailState(id);
    }
    notifySaleInvoiceBySms(id, smsOptions) {
        return this.saleInvoiceApplication.notifySaleInvoiceBySms(id, {
            notificationKey: smsOptions?.notificationKey ?? smsOptions?.notification_key,
        });
    }
    getSaleInvoiceSmsDetails(id, notificationKey) {
        return this.saleInvoiceApplication.getSaleInvoiceSmsDetails(id, {
            notificationKey,
        });
    }
    generateSaleInvoiceSharableLink(id, dto) {
        return this.saleInvoiceApplication.generateSaleInvoiceSharableLink(id, dto?.publicity, dto?.expiryTime);
    }
};
exports.SaleInvoicesController = SaleInvoicesController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Delete, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which sale invoices can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable sale invoices.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleInvoicesController.prototype, "validateBulkDeleteSaleInvoices", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Delete, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple sale invoices.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale invoices deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], SaleInvoicesController.prototype, "bulkDeleteSaleInvoices", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Create, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new sale invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Sale invoice created successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaleInvoice_dto_1.CreateSaleInvoiceDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "createSaleInvoice", null);
__decorate([
    (0, common_1.Post)(':id/mail'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Send the sale invoice mail.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale invoice mail sent successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "sendSaleInvoiceMail", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Edit, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given sale invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale invoice edited successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, SaleInvoice_dto_1.EditSaleInvoiceDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "editSaleInvoice", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Delete, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given sale invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "deleteSaleInvoice", null);
__decorate([
    (0, common_1.Get)('receivable'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the receivable sale invoices.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The receivable sale invoices have been successfully retrieved.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The customer not found.' }),
    (0, swagger_1.ApiQuery)({
        name: 'customerId',
        required: false,
        type: Number,
        description: 'The customer id',
    }),
    __param(0, (0, common_1.Query)('customerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "getReceivableSaleInvoices", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice state has been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(SaleInvoiceState_dto_1.SaleInvoiceStateResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "getSaleInvoiceState", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice details have been successfully retrieved.',
        content: {
            'application/json': {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto) },
            },
            'application/json+html': {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SaleInvoiceHtmlResponse_dto_1.SaleInvoiceHtmlContentResponseDto) },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Headers)('accept')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, Object]),
    __metadata("design:returntype", Promise)
], SaleInvoicesController.prototype, "getSaleInvoice", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoices.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoices have been successfully retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetSaleInvoicesQuery_dto_1.GetSaleInvoicesQueryDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "getSaleInvoices", null);
__decorate([
    (0, common_1.Put)(':id/deliver'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Edit, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Deliver the given sale invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice has been successfully marked asdelivered.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "deliverSaleInvoice", null);
__decorate([
    (0, common_1.Post)(':id/writeoff'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Writeoff, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Write off the given sale invoice.' }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice has been successfully written off.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "writeOff", null);
__decorate([
    (0, common_1.Post)(':id/cancel-writeoff'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Writeoff, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel the written off sale invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice has been successfully marked as not written off.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "cancelWrittenoff", null);
__decorate([
    (0, common_1.Get)(':id/payments'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice payments.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of payment transactions for the invoice.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(InvoicePaymentTransactionResponse_dto_1.InvoicePaymentTransactionDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "getInvoicePayments", null);
__decorate([
    (0, common_1.Get)(':id/html'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice HTML.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice HTML content has been successfully retrieved.',
        schema: { type: 'string', example: '<html>...</html>' },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "saleInvoiceHtml", null);
__decorate([
    (0, common_1.Get)(':id/mail'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice mail state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sale invoice mail state retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The sale invoice not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SaleInvoicesController.prototype, "getSaleInvoiceMailState", null);
__decorate([
    (0, common_1.Post)(':id/notify-by-sms'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.NotifyBySms, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Notify the given sale invoice by SMS.' }),
    (0, swagger_1.ApiBody)({
        description: 'The sale invoice SMS notification options.',
        type: NotifySaleInvoiceBySms_dto_1.NotifySaleInvoiceBySmsDto,
        required: false,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice has been notified by SMS.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, NotifySaleInvoiceBySms_dto_1.NotifySaleInvoiceBySmsDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "notifySaleInvoiceBySms", null);
__decorate([
    (0, common_1.Get)(':id/sms-details'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.View, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the sale invoice SMS details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The sale invoice SMS details have been retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto) },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'notificationKey',
        required: false,
        type: String,
        description: 'The SMS notification key. Defaults to `details`.',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('notificationKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "getSaleInvoiceSmsDetails", null);
__decorate([
    (0, common_1.Post)(':id/generate-link'),
    (0, RequirePermission_decorator_1.RequirePermission)(SaleInvoice_types_1.SaleInvoiceAction.Edit, Roles_types_1.AbilitySubject.SaleInvoice),
    (0, swagger_1.ApiOperation)({
        summary: 'Generate sharable sale invoice link (private or public)',
    }),
    (0, swagger_1.ApiBody)({
        type: GenerateSaleInvoiceSharableLink_dto_1.GenerateSaleInvoiceSharableLinkDto,
        required: false,
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The link has been generated successfully.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(GenerateSaleInvoiceSharableLinkResponse_dto_1.GenerateSaleInvoiceSharableLinkResponseDto),
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The sale invoice id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, GenerateSaleInvoiceSharableLink_dto_1.GenerateSaleInvoiceSharableLinkDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "generateSaleInvoiceSharableLink", null);
exports.SaleInvoicesController = SaleInvoicesController = __decorate([
    (0, common_1.Controller)('sale-invoices'),
    (0, swagger_1.ApiTags)('Sale Invoices'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.SaleInvoices),
    (0, swagger_1.ApiExtraModels)(SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(SaleInvoiceState_dto_1.SaleInvoiceStateResponseDto),
    (0, swagger_1.ApiExtraModels)(GenerateSaleInvoiceSharableLinkResponse_dto_1.GenerateSaleInvoiceSharableLinkResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, swagger_1.ApiExtraModels)(InvoicePaymentTransactionResponse_dto_1.InvoicePaymentTransactionDto),
    (0, swagger_1.ApiExtraModels)(SaleInvoiceHtmlResponse_dto_1.SaleInvoiceHtmlContentResponseDto),
    (0, swagger_1.ApiExtraModels)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [SaleInvoices_application_1.SaleInvoiceApplication])
], SaleInvoicesController);
//# sourceMappingURL=SaleInvoices.controller.js.map