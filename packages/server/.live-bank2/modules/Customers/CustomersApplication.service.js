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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersApplication = void 0;
const common_1 = require("@nestjs/common");
const GetCustomer_service_1 = require("./queries/GetCustomer.service");
const CreateCustomer_service_1 = require("./commands/CreateCustomer.service");
const EditCustomer_service_1 = require("./commands/EditCustomer.service");
const DeleteCustomer_service_1 = require("./commands/DeleteCustomer.service");
const EditOpeningBalanceCustomer_service_1 = require("./commands/EditOpeningBalanceCustomer.service");
const GetCustomers_service_1 = require("./queries/GetCustomers.service");
const BulkDeleteCustomers_service_1 = require("./BulkDeleteCustomers.service");
const ValidateBulkDeleteCustomers_service_1 = require("./ValidateBulkDeleteCustomers.service");
let CustomersApplication = class CustomersApplication {
    constructor(getCustomerService, createCustomerService, editCustomerService, deleteCustomerService, editOpeningBalanceService, getCustomersService, bulkDeleteCustomersService, validateBulkDeleteCustomersService) {
        this.getCustomerService = getCustomerService;
        this.createCustomerService = createCustomerService;
        this.editCustomerService = editCustomerService;
        this.deleteCustomerService = deleteCustomerService;
        this.editOpeningBalanceService = editOpeningBalanceService;
        this.getCustomersService = getCustomersService;
        this.bulkDeleteCustomersService = bulkDeleteCustomersService;
        this.validateBulkDeleteCustomersService = validateBulkDeleteCustomersService;
        this.getCustomer = (customerId) => {
            return this.getCustomerService.getCustomer(customerId);
        };
        this.createCustomer = (customerDTO) => {
            return this.createCustomerService.createCustomer(customerDTO);
        };
        this.editCustomer = (customerId, customerDTO) => {
            return this.editCustomerService.editCustomer(customerId, customerDTO);
        };
        this.deleteCustomer = (customerId) => {
            return this.deleteCustomerService.deleteCustomer(customerId);
        };
        this.editOpeningBalance = (customerId, openingBalanceEditDTO) => {
            return this.editOpeningBalanceService.changeOpeningBalance(customerId, openingBalanceEditDTO);
        };
        this.getCustomers = (filterDTO) => {
            return this.getCustomersService.getCustomersList(filterDTO);
        };
        this.bulkDeleteCustomers = (customerIds, options) => {
            return this.bulkDeleteCustomersService.bulkDeleteCustomers(customerIds, options);
        };
        this.validateBulkDeleteCustomers = (customerIds) => {
            return this.validateBulkDeleteCustomersService.validateBulkDeleteCustomers(customerIds);
        };
    }
};
exports.CustomersApplication = CustomersApplication;
exports.CustomersApplication = CustomersApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetCustomer_service_1.GetCustomerService,
        CreateCustomer_service_1.CreateCustomer,
        EditCustomer_service_1.EditCustomer,
        DeleteCustomer_service_1.DeleteCustomer,
        EditOpeningBalanceCustomer_service_1.EditOpeningBalanceCustomer,
        GetCustomers_service_1.GetCustomers,
        BulkDeleteCustomers_service_1.BulkDeleteCustomersService,
        ValidateBulkDeleteCustomers_service_1.ValidateBulkDeleteCustomersService])
], CustomersApplication);
//# sourceMappingURL=CustomersApplication.service.js.map