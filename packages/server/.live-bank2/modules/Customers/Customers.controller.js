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
exports.CustomersController = void 0;
const common_1 = require("@nestjs/common");
const CustomersApplication_service_1 = require("./CustomersApplication.service");
const CustomerOpeningBalanceEdit_dto_1 = require("./dtos/CustomerOpeningBalanceEdit.dto");
const swagger_1 = require("@nestjs/swagger");
const CreateCustomer_dto_1 = require("./dtos/CreateCustomer.dto");
const EditCustomer_dto_1 = require("./dtos/EditCustomer.dto");
const CustomerResponse_dto_1 = require("./dtos/CustomerResponse.dto");
const CustomersListResponse_dto_1 = require("./dtos/CustomersListResponse.dto");
const GetCustomersQuery_dto_1 = require("./dtos/GetCustomersQuery.dto");
const BulkDeleteCustomers_dto_1 = require("./dtos/BulkDeleteCustomers.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Customers_types_1 = require("./types/Customers.types");
let CustomersController = class CustomersController {
    constructor(customersApplication) {
        this.customersApplication = customersApplication;
    }
    getCustomer(customerId) {
        return this.customersApplication.getCustomer(customerId);
    }
    getCustomers(filterDTO) {
        return this.customersApplication.getCustomers(filterDTO);
    }
    createCustomer(customerDTO) {
        return this.customersApplication.createCustomer(customerDTO);
    }
    editCustomer(customerId, customerDTO) {
        return this.customersApplication.editCustomer(customerId, customerDTO);
    }
    deleteCustomer(customerId) {
        return this.customersApplication.deleteCustomer(customerId);
    }
    editOpeningBalance(customerId, openingBalanceDTO) {
        return this.customersApplication.editOpeningBalance(customerId, openingBalanceDTO);
    }
    validateBulkDeleteCustomers(bulkDeleteDto) {
        return this.customersApplication.validateBulkDeleteCustomers(bulkDeleteDto.ids);
    }
    async bulkDeleteCustomers(bulkDeleteDto) {
        return this.customersApplication.bulkDeleteCustomers(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
};
exports.CustomersController = CustomersController;
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.View, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the customer details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customer details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerResponse_dto_1.CustomerResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "getCustomer", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.View, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the customers paginated list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customers have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CustomersListResponse_dto_1.CustomersListResponseDto) },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetCustomersQuery_dto_1.GetCustomersQueryDto]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "getCustomers", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Create, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new customer.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The customer has been successfully created.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerResponse_dto_1.CustomerResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCustomer_dto_1.CreateCustomerDto]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "createCustomer", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Edit, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given customer.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customer has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerResponse_dto_1.CustomerResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditCustomer_dto_1.EditCustomerDto]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "editCustomer", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Delete, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given customer.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customer has been successfully deleted.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "deleteCustomer", null);
__decorate([
    (0, common_1.Put)(':id/opening-balance'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Edit, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the opening balance of the given customer.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customer opening balance has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerResponse_dto_1.CustomerResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CustomerOpeningBalanceEdit_dto_1.CustomerOpeningBalanceEditDto]),
    __metadata("design:returntype", void 0)
], CustomersController.prototype, "editOpeningBalance", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Delete, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which customers can be deleted and returns counts of deletable and non-deletable customers.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed. Returns counts and IDs of deletable and non-deletable customers.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(BulkDeleteCustomers_dto_1.ValidateBulkDeleteCustomersResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteCustomers_dto_1.BulkDeleteCustomersDto]),
    __metadata("design:returntype", Promise)
], CustomersController.prototype, "validateBulkDeleteCustomers", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.CustomerAction.Delete, Roles_types_1.AbilitySubject.Customer),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple customers in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The customers have been successfully deleted.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteCustomers_dto_1.BulkDeleteCustomersDto]),
    __metadata("design:returntype", Promise)
], CustomersController.prototype, "bulkDeleteCustomers", null);
exports.CustomersController = CustomersController = __decorate([
    (0, common_1.Controller)('customers'),
    (0, swagger_1.ApiTags)('Customers'),
    (0, swagger_1.ApiExtraModels)(CustomerResponse_dto_1.CustomerResponseDto),
    (0, swagger_1.ApiExtraModels)(CustomersListResponse_dto_1.CustomersListResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDeleteCustomers_dto_1.ValidateBulkDeleteCustomersResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [CustomersApplication_service_1.CustomersApplication])
], CustomersController);
//# sourceMappingURL=Customers.controller.js.map