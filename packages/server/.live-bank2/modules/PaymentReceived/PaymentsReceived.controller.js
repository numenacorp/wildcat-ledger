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
exports.PaymentReceivesController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const PaymentReceived_application_1 = require("./PaymentReceived.application");
const GetPaymentsReceivedQuery_dto_1 = require("./dtos/GetPaymentsReceivedQuery.dto");
const PaymentReceived_dto_1 = require("./dtos/PaymentReceived.dto");
const accept_type_1 = require("../../constants/accept-type");
const PaymentReceivedResponse_dto_1 = require("./dtos/PaymentReceivedResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const PaymentReceivedStateResponse_dto_1 = require("./dtos/PaymentReceivedStateResponse.dto");
const PaymentReceivedHtmlResponse_dto_1 = require("./dtos/PaymentReceivedHtmlResponse.dto");
const PaymentReceiveEditPageResponse_dto_1 = require("./dtos/PaymentReceiveEditPageResponse.dto");
const PaymentReceiveMailOpts_dto_1 = require("./dtos/PaymentReceiveMailOpts.dto");
const PaymentReceiveMailStateResponse_dto_1 = require("./dtos/PaymentReceiveMailStateResponse.dto");
const PaymentReceiveMailResponse_dto_1 = require("./dtos/PaymentReceiveMailResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const SmsNotificationDetailsResponse_dto_1 = require("../../common/dtos/SmsNotificationDetailsResponse.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const PaymentReceived_types_1 = require("./types/PaymentReceived.types");
const SmsNotificationsFeatureGuard_1 = require("../SMS/SmsNotificationsFeatureGuard");
let PaymentReceivesController = class PaymentReceivesController {
    constructor(paymentReceivesApplication) {
        this.paymentReceivesApplication = paymentReceivesApplication;
    }
    sendPaymentReceiveMail(paymentReceiveId, messageOpts) {
        return this.paymentReceivesApplication.notifyPaymentByMail(paymentReceiveId, messageOpts);
    }
    getPaymentReceiveEditPage(paymentReceiveId) {
        return this.paymentReceivesApplication.getPaymentReceivedEditPage(paymentReceiveId);
    }
    getPaymentReceiveMailOptions(paymentReceiveId) {
        return this.paymentReceivesApplication.getPaymentMailOptions(paymentReceiveId);
    }
    createPaymentReceived(paymentReceiveDTO) {
        return this.paymentReceivesApplication.createPaymentReceived(paymentReceiveDTO);
    }
    editPaymentReceive(paymentReceiveId, paymentReceiveDTO) {
        return this.paymentReceivesApplication.editPaymentReceive(paymentReceiveId, paymentReceiveDTO);
    }
    deletePaymentReceive(paymentReceiveId) {
        return this.paymentReceivesApplication.deletePaymentReceive(paymentReceiveId);
    }
    getPaymentsReceived(filterDTO) {
        return this.paymentReceivesApplication.getPaymentsReceived(filterDTO);
    }
    validateBulkDeletePaymentsReceived(bulkDeleteDto) {
        return this.paymentReceivesApplication.validateBulkDeletePaymentReceives(bulkDeleteDto.ids);
    }
    bulkDeletePaymentsReceived(bulkDeleteDto) {
        return this.paymentReceivesApplication.bulkDeletePaymentReceives(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    getPaymentReceivedState() {
        return this.paymentReceivesApplication.getPaymentReceivedState();
    }
    getPaymentReceiveInvoices(paymentReceiveId) {
        return this.paymentReceivesApplication.getPaymentReceiveInvoices(paymentReceiveId);
    }
    notifyPaymentReceiveBySms(paymentReceiveId) {
        return this.paymentReceivesApplication.notifyPaymentReceiveBySms(paymentReceiveId);
    }
    getPaymentReceiveSmsDetails(paymentReceiveId) {
        return this.paymentReceivesApplication.getPaymentReceiveSmsDetails(paymentReceiveId);
    }
    async getPaymentReceive(paymentReceiveId, acceptHeader, res) {
        if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const [pdfContent, filename] = await this.paymentReceivesApplication.getPaymentReceivePdf(paymentReceiveId);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
                'Content-Disposition': `attachment; filename="${filename}"`,
            });
            res.send(pdfContent);
        }
        else if (acceptHeader?.includes(accept_type_1.AcceptType.ApplicationTextHtml)) {
            const htmlContent = await this.paymentReceivesApplication.getPaymentReceivedHtml(paymentReceiveId);
            return { htmlContent };
        }
        else {
            return this.paymentReceivesApplication.getPaymentReceive(paymentReceiveId);
        }
    }
};
exports.PaymentReceivesController = PaymentReceivesController;
__decorate([
    (0, common_1.Post)(':id/mail'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiBody)({
        description: 'The payment receive mail options',
        type: PaymentReceiveMailOpts_dto_1.PaymentReceiveMailOptsDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment receive mail has been successfully sent.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(PaymentReceiveMailResponse_dto_1.PaymentReceiveMailResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "sendPaymentReceiveMail", null);
__decorate([
    (0, common_1.Get)(':id/edit-page'),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received edit page data.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(PaymentReceiveEditPageResponse_dto_1.PaymentReceiveEditPageResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentReceiveEditPage", null);
__decorate([
    (0, common_1.Get)(':id/mail'),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment receive mail options have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(PaymentReceiveMailStateResponse_dto_1.PaymentReceiveMailStateResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentReceiveMailOptions", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.Create, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new payment received.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaymentReceived_dto_1.CreatePaymentReceivedDto]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "createPaymentReceived", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.Edit, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given payment received.' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, PaymentReceived_dto_1.EditPaymentReceivedDto]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "editPaymentReceive", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.Delete, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given payment received.' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "deletePaymentReceive", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.View, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment received list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received has been retrieved successfully.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetPaymentsReceivedQuery_dto_1.GetPaymentsReceivedQueryDto]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentsReceived", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.Delete, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which payments received can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable payments received.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], PaymentReceivesController.prototype, "validateBulkDeletePaymentsReceived", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.Delete, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple payments received.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Payments received deleted successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "bulkDeletePaymentsReceived", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.View, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment received state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received state has been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(PaymentReceivedStateResponse_dto_1.PaymentReceivedStateResponseDto),
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentReceivedState", null);
__decorate([
    (0, common_1.Get)(':id/invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.View, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment received invoices.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received invoices have been successfully retrieved.',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentReceiveInvoices", null);
__decorate([
    (0, common_1.Post)(':id/notify-by-sms'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.NotifyBySms, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Notify the given payment received by SMS.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received has been notified by SMS.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The payment received id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "notifyPaymentReceiveBySms", null);
__decorate([
    (0, common_1.Get)(':id/sms-details'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.View, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment received SMS details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received SMS details have been retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto) },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The payment received id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentReceivesController.prototype, "getPaymentReceiveSmsDetails", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(PaymentReceived_types_1.PaymentReceiveAction.View, Roles_types_1.AbilitySubject.PaymentReceive),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment received details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment received details have been successfully retrieved.',
        content: {
            'application/json': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto),
                },
            },
            'application/json+html': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(PaymentReceivedHtmlResponse_dto_1.PaymentReceivedHtmlContentResponseDto),
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Headers)('accept')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, Object]),
    __metadata("design:returntype", Promise)
], PaymentReceivesController.prototype, "getPaymentReceive", null);
exports.PaymentReceivesController = PaymentReceivesController = __decorate([
    (0, common_1.Controller)('payments-received'),
    (0, swagger_1.ApiTags)('Payments Received'),
    (0, swagger_1.ApiExtraModels)(PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceivedStateResponse_dto_1.PaymentReceivedStateResponseDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceivedHtmlResponse_dto_1.PaymentReceivedHtmlContentResponseDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceiveEditPageResponse_dto_1.PaymentReceiveEditPageResponseDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceiveMailOpts_dto_1.PaymentReceiveMailOptsDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceiveMailStateResponse_dto_1.PaymentReceiveMailStateResponseDto),
    (0, swagger_1.ApiExtraModels)(PaymentReceiveMailResponse_dto_1.PaymentReceiveMailResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, swagger_1.ApiExtraModels)(SmsNotificationDetailsResponse_dto_1.SmsNotificationDetailsResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [PaymentReceived_application_1.PaymentReceivesApplication])
], PaymentReceivesController);
//# sourceMappingURL=PaymentsReceived.controller.js.map