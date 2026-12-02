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
exports.TaxRatesController = void 0;
const common_1 = require("@nestjs/common");
const TaxRate_application_1 = require("./TaxRate.application");
const swagger_1 = require("@nestjs/swagger");
const TaxRate_dto_1 = require("./dtos/TaxRate.dto");
const TaxRateResponse_dto_1 = require("./dtos/TaxRateResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const TaxRates_types_1 = require("./TaxRates.types");
const SalesTaxFeatureGuard_1 = require("./SalesTaxFeatureGuard");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let TaxRatesController = class TaxRatesController {
    constructor(taxRatesApplication) {
        this.taxRatesApplication = taxRatesApplication;
    }
    createTaxRate(createTaxRateDTO) {
        return this.taxRatesApplication.createTaxRate(createTaxRateDTO);
    }
    editTaxRate(taxRateId, editTaxRateDTO) {
        return this.taxRatesApplication.editTaxRate(taxRateId, editTaxRateDTO);
    }
    deleteTaxRate(taxRateId) {
        return this.taxRatesApplication.deleteTaxRate(taxRateId);
    }
    getTaxRate(taxRateId) {
        return this.taxRatesApplication.getTaxRate(taxRateId);
    }
    getTaxRates() {
        return this.taxRatesApplication.getTaxRates();
    }
    activateTaxRate(taxRateId) {
        return this.taxRatesApplication.activateTaxRate(taxRateId);
    }
    inactivateTaxRate(taxRateId) {
        return this.taxRatesApplication.inactivateTaxRate(taxRateId);
    }
};
exports.TaxRatesController = TaxRatesController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.CREATE, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new tax rate.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The tax rate has been successfully created.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TaxRate_dto_1.CreateTaxRateDto]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "createTaxRate", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.EDIT, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given tax rate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rate has been successfully updated.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, TaxRate_dto_1.EditTaxRateDto]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "editTaxRate", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.DELETE, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given tax rate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rate has been successfully deleted.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "deleteTaxRate", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.VIEW, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the tax rate details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rate details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "getTaxRate", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.VIEW, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the tax rates.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rates have been successfully retrieved.',
        type: [TaxRateResponse_dto_1.TaxRateResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "getTaxRates", null);
__decorate([
    (0, common_1.Put)(':id/activate'),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.EDIT, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Activate the given tax rate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rate has been successfully activated.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "activateTaxRate", null);
__decorate([
    (0, common_1.Put)(':id/inactivate'),
    (0, RequirePermission_decorator_1.RequirePermission)(TaxRates_types_1.TaxRateAction.EDIT, Roles_types_1.AbilitySubject.TaxRate),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate the given tax rate.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The tax rate has been successfully inactivated.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TaxRateResponse_dto_1.TaxRateResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TaxRatesController.prototype, "inactivateTaxRate", null);
exports.TaxRatesController = TaxRatesController = __decorate([
    (0, common_1.Controller)('tax-rates'),
    (0, swagger_1.ApiTags)('Tax Rates'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.SalesTax),
    (0, swagger_1.ApiExtraModels)(TaxRateResponse_dto_1.TaxRateResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard, SalesTaxFeatureGuard_1.SalesTaxFeatureGuard),
    __metadata("design:paramtypes", [TaxRate_application_1.TaxRatesApplication])
], TaxRatesController);
//# sourceMappingURL=TaxRate.controller.js.map