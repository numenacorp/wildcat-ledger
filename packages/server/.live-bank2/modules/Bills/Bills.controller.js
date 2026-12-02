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
exports.BillsController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const Bills_application_1 = require("./Bills.application");
const Bill_dto_1 = require("./dtos/Bill.dto");
const GetBillsQuery_dto_1 = require("./dtos/GetBillsQuery.dto");
const BillResponse_dto_1 = require("./dtos/BillResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Bills_types_1 = require("./Bills.types");
const BillPaymentTransactionResponse_dto_1 = require("./dtos/BillPaymentTransactionResponse.dto");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let BillsController = class BillsController {
    constructor(billsApplication) {
        this.billsApplication = billsApplication;
    }
    validateBulkDeleteBills(bulkDeleteDto) {
        return this.billsApplication.validateBulkDeleteBills(bulkDeleteDto.ids);
    }
    bulkDeleteBills(bulkDeleteDto) {
        return this.billsApplication.bulkDeleteBills(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
    createBill(billDTO) {
        return this.billsApplication.createBill(billDTO);
    }
    editBill(billId, billDTO) {
        return this.billsApplication.editBill(billId, billDTO);
    }
    deleteBill(billId) {
        return this.billsApplication.deleteBill(billId);
    }
    getBills(filterDTO) {
        return this.billsApplication.getBills(filterDTO);
    }
    getBillPaymentTransactions(billId) {
        return this.billsApplication.getBillPaymentTransactions(billId);
    }
    getBill(billId) {
        return this.billsApplication.getBill(billId);
    }
    openBill(billId) {
        return this.billsApplication.openBill(billId);
    }
    getDueBills(vendorId) {
        return this.billsApplication.getDueBills(vendorId);
    }
};
exports.BillsController = BillsController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Delete, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({
        summary: 'Validate which bills can be deleted and return the results.',
    }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable bills.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], BillsController.prototype, "validateBulkDeleteBills", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Delete, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple bills.' }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bills deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], BillsController.prototype, "bulkDeleteBills", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Create, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new bill.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Bill_dto_1.CreateBillDto]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "createBill", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Edit, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given bill.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Bill_dto_1.EditBillDto]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "editBill", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Delete, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given bill.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "deleteBill", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.View, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bills.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bill details has been retrieved successfully',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(BillResponse_dto_1.BillResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetBillsQuery_dto_1.GetBillsQueryDto]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "getBills", null);
__decorate([
    (0, common_1.Get)(':id/payment-transactions'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.View, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieve the specific bill associated payment transactions.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of payment transactions for the bill.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(BillPaymentTransactionResponse_dto_1.BillPaymentTransactionDto) },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "getBillPaymentTransactions", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.View, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bill details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bill details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BillResponse_dto_1.BillResponseDto),
        },
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "getBill", null);
__decorate([
    (0, common_1.Patch)(':id/open'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.Edit, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Open the given bill.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The bill id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "openBill", null);
__decorate([
    (0, common_1.Get)('due'),
    (0, RequirePermission_decorator_1.RequirePermission)(Bills_types_1.BillAction.View, Roles_types_1.AbilitySubject.Bill),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the due bills.' }),
    (0, swagger_1.ApiQuery)({
        name: 'vendor_id',
        required: false,
        type: Number,
        description: 'Filter due bills by vendor ID.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of due bills (optionally filtered by vendor).',
    }),
    __param(0, (0, common_1.Query)('vendor_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillsController.prototype, "getDueBills", null);
exports.BillsController = BillsController = __decorate([
    (0, common_1.Controller)('bills'),
    (0, swagger_1.ApiTags)('Bills'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Bills),
    (0, swagger_1.ApiExtraModels)(BillResponse_dto_1.BillResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, swagger_1.ApiExtraModels)(BillPaymentTransactionResponse_dto_1.BillPaymentTransactionDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [Bills_application_1.BillsApplication])
], BillsController);
//# sourceMappingURL=Bills.controller.js.map