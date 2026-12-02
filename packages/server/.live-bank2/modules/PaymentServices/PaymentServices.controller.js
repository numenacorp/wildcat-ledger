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
exports.PaymentServicesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const PaymentServicesApplication_1 = require("./PaymentServicesApplication");
const types_1 = require("./types");
let PaymentServicesController = class PaymentServicesController {
    constructor(paymentServicesApp) {
        this.paymentServicesApp = paymentServicesApp;
    }
    async getPaymentServicesSpecificInvoice() {
        return this.paymentServicesApp.getPaymentServicesForInvoice();
    }
    async getPaymentMethodsState() {
        return this.paymentServicesApp.getPaymentMethodsState();
    }
    async getPaymentService(paymentServiceId) {
        return this.paymentServicesApp.getPaymentService(paymentServiceId);
    }
    async updatePaymentMethod(paymentMethodId, updatePaymentMethodDTO) {
        await this.paymentServicesApp.editPaymentMethod(paymentMethodId, updatePaymentMethodDTO);
        return {
            id: paymentMethodId,
            message: 'The given payment method has been updated.',
        };
    }
    async deletePaymentMethod(paymentMethodId) {
        await this.paymentServicesApp.deletePaymentMethod(paymentMethodId);
        return {
            id: paymentMethodId,
            message: 'The payment method has been deleted.',
        };
    }
};
exports.PaymentServicesController = PaymentServicesController;
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the payment services for the invoice.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Payment services have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(types_1.PaymentIntegrationDto) },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PaymentServicesController.prototype, "getPaymentServicesSpecificInvoice", null);
__decorate([
    (0, common_1.Get)('/state'),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the payment methods state (Stripe, etc.).',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Payment methods state has been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(types_1.GetPaymentMethodsStateDto) },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PaymentServicesController.prototype, "getPaymentMethodsState", null);
__decorate([
    (0, common_1.Get)('/:paymentServiceId'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves a specific payment service details.' }),
    (0, swagger_1.ApiParam)({
        name: 'paymentServiceId',
        type: Number,
        description: 'Payment service id.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Payment service details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(types_1.PaymentIntegrationDto) },
    }),
    __param(0, (0, common_1.Param)('paymentServiceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PaymentServicesController.prototype, "getPaymentService", null);
__decorate([
    (0, common_1.Post)('/:paymentMethodId'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Updates the given payment method.' }),
    (0, swagger_1.ApiParam)({
        name: 'paymentMethodId',
        type: Number,
        description: 'Payment method id.',
    }),
    (0, swagger_1.ApiBody)({
        type: types_1.EditPaymentMethodDTO,
        description: 'Payment method update payload.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment method has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(types_1.PaymentMethodMutationResponseDto) },
    }),
    __param(0, (0, common_1.Param)('paymentMethodId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, types_1.EditPaymentMethodDTO]),
    __metadata("design:returntype", Promise)
], PaymentServicesController.prototype, "updatePaymentMethod", null);
__decorate([
    (0, common_1.Delete)('/:paymentMethodId'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes the given payment method.' }),
    (0, swagger_1.ApiParam)({
        name: 'paymentMethodId',
        type: Number,
        description: 'Payment method id.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The payment method has been successfully deleted.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(types_1.PaymentMethodMutationResponseDto) },
    }),
    __param(0, (0, common_1.Param)('paymentMethodId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PaymentServicesController.prototype, "deletePaymentMethod", null);
exports.PaymentServicesController = PaymentServicesController = __decorate([
    (0, swagger_1.ApiTags)('Payment Services'),
    (0, swagger_1.ApiExtraModels)(types_1.GetPaymentMethodsStateDto),
    (0, swagger_1.ApiExtraModels)(types_1.PaymentMethodMutationResponseDto),
    (0, swagger_1.ApiExtraModels)(types_1.PaymentIntegrationDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.Controller)('payment-services'),
    __metadata("design:paramtypes", [PaymentServicesApplication_1.PaymentServicesApplication])
], PaymentServicesController);
//# sourceMappingURL=PaymentServices.controller.js.map