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
exports.BillPaymentsController = void 0;
const common_1 = require("@nestjs/common");
const BillPaymentsApplication_service_1 = require("./BillPaymentsApplication.service");
const swagger_1 = require("@nestjs/swagger");
const BillPayment_dto_1 = require("./dtos/BillPayment.dto");
const GetBillPaymentsFilter_dto_1 = require("./dtos/GetBillPaymentsFilter.dto");
const BillPaymentsPages_service_1 = require("./commands/BillPaymentsPages.service");
const BillPaymentResponse_dto_1 = require("./dtos/BillPaymentResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const BillPayments_types_1 = require("./types/BillPayments.types");
const BillPaymentPageEntry_dto_1 = require("./dtos/BillPaymentPageEntry.dto");
const BillPaymentEditPageResponse_dto_1 = require("./dtos/BillPaymentEditPageResponse.dto");
let BillPaymentsController = class BillPaymentsController {
    constructor(billPaymentsApplication, billPaymentsPagesService) {
        this.billPaymentsApplication = billPaymentsApplication;
        this.billPaymentsPagesService = billPaymentsPagesService;
    }
    createBillPayment(billPaymentDTO) {
        return this.billPaymentsApplication.createBillPayment(billPaymentDTO);
    }
    validateBulkDeleteBillPayments(bulkDeleteDto) {
        return this.billPaymentsApplication.validateBulkDeleteBillPayments(bulkDeleteDto.ids);
    }
    bulkDeleteBillPayments(bulkDeleteDto) {
        return this.billPaymentsApplication.bulkDeleteBillPayments(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    deleteBillPayment(billPaymentId) {
        return this.billPaymentsApplication.deleteBillPayment(Number(billPaymentId));
    }
    editBillPayment(billPaymentId, billPaymentDTO) {
        return this.billPaymentsApplication.editBillPayment(Number(billPaymentId), billPaymentDTO);
    }
    async getBillPaymentNewPageEntries(vendorId) {
        const entries = await this.billPaymentsPagesService.getNewPageEntries(vendorId);
        return entries;
    }
    getPaymentBills(billPaymentId) {
        return this.billPaymentsApplication.getPaymentBills(Number(billPaymentId));
    }
    async getBillPaymentEditPage(billPaymentId) {
        const billPaymentsWithEditEntries = await this.billPaymentsPagesService.getBillPaymentEditPage(billPaymentId);
        return billPaymentsWithEditEntries;
    }
    getBillPayment(billPaymentId) {
        return this.billPaymentsApplication.getBillPayment(Number(billPaymentId));
    }
    getBillPayments(filterDTO) {
        return this.billPaymentsApplication.getBillPayments(filterDTO);
    }
};
exports.BillPaymentsController = BillPaymentsController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.Create, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new bill payment.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BillPayment_dto_1.CreateBillPaymentDto]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "createBillPayment", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.Delete, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which bill payments can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable bill payments.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], BillPaymentsController.prototype, "validateBulkDeleteBillPayments", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.Delete, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple bill payments.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bill payments deleted successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "bulkDeleteBillPayments", null);
__decorate([
    (0, common_1.Delete)(':billPaymentId'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.Delete, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given bill payment.' }),
    (0, swagger_1.ApiParam)({
        name: 'billPaymentId',
        required: true,
        type: Number,
        description: 'The bill payment id',
    }),
    __param(0, (0, common_1.Param)('billPaymentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "deleteBillPayment", null);
__decorate([
    (0, common_1.Put)(':billPaymentId'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.Edit, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given bill payment.' }),
    (0, swagger_1.ApiParam)({
        name: 'billPaymentId',
        required: true,
        type: Number,
        description: 'The bill payment id',
    }),
    __param(0, (0, common_1.Param)('billPaymentId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, BillPayment_dto_1.EditBillPaymentDto]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "editBillPayment", null);
__decorate([
    (0, common_1.Get)('/new-page/entries'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.View, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the payable entries of the new page once vendor be selected.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'vendorId',
        required: true,
        type: Number,
        description: 'The vendor id',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of payable bill entries for the new payment page.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(BillPaymentPageEntry_dto_1.BillPaymentPageEntryDto) },
        },
    }),
    __param(0, (0, common_1.Query)('vendorId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BillPaymentsController.prototype, "getBillPaymentNewPageEntries", null);
__decorate([
    (0, common_1.Get)(':billPaymentId/bills'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.View, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bills of the given bill payment.' }),
    (0, swagger_1.ApiParam)({
        name: 'billPaymentId',
        required: true,
        type: Number,
        description: 'The bill payment id',
    }),
    __param(0, (0, common_1.Param)('billPaymentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "getPaymentBills", null);
__decorate([
    (0, common_1.Get)('/:billPaymentId/edit-page'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.View, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the edit page of the given bill payment.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'billPaymentId',
        required: true,
        type: Number,
        description: 'The bill payment id',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bill payment edit page data.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(BillPaymentEditPageResponse_dto_1.BillPaymentEditPageResponseDto) },
    }),
    __param(0, (0, common_1.Param)('billPaymentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BillPaymentsController.prototype, "getBillPaymentEditPage", null);
__decorate([
    (0, common_1.Get)(':billPaymentId'),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.View, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bill payment details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bill payment details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BillPaymentResponse_dto_1.BillPaymentResponseDto),
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'billPaymentId',
        required: true,
        type: Number,
        description: 'The bill payment id',
    }),
    __param(0, (0, common_1.Param)('billPaymentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "getBillPayment", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(BillPayments_types_1.IPaymentMadeAction.View, Roles_types_1.AbilitySubject.PaymentMade),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bill payments list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bill payments have been successfully retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(BillPaymentResponse_dto_1.BillPaymentResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'filterDTO',
        required: true,
        type: GetBillPaymentsFilter_dto_1.GetBillPaymentsFilterDto,
        description: 'The bill payments filter dto',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetBillPaymentsFilter_dto_1.GetBillPaymentsFilterDto]),
    __metadata("design:returntype", void 0)
], BillPaymentsController.prototype, "getBillPayments", null);
exports.BillPaymentsController = BillPaymentsController = __decorate([
    (0, common_1.Controller)('bill-payments'),
    (0, swagger_1.ApiTags)('Bill Payments'),
    (0, swagger_1.ApiExtraModels)(BillPaymentResponse_dto_1.BillPaymentResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(BillPaymentPageEntry_dto_1.BillPaymentPageEntryDto),
    (0, swagger_1.ApiExtraModels)(BillPaymentEditPageResponse_dto_1.BillPaymentEditPageResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [BillPaymentsApplication_service_1.BillPaymentsApplication,
        BillPaymentsPages_service_1.BillPaymentsPages])
], BillPaymentsController);
//# sourceMappingURL=BillPayments.controller.js.map