"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const ActivateCustomer_service_1 = require("./commands/ActivateCustomer.service");
const CreateCustomer_service_1 = require("./commands/CreateCustomer.service");
const CustomerValidators_service_1 = require("./commands/CustomerValidators.service");
const EditCustomer_service_1 = require("./commands/EditCustomer.service");
const EditOpeningBalanceCustomer_service_1 = require("./commands/EditOpeningBalanceCustomer.service");
const GetCustomer_service_1 = require("./queries/GetCustomer.service");
const CreateEditCustomerDTO_service_1 = require("./commands/CreateEditCustomerDTO.service");
const Customers_controller_1 = require("./Customers.controller");
const CustomersApplication_service_1 = require("./CustomersApplication.service");
const DeleteCustomer_service_1 = require("./commands/DeleteCustomer.service");
const CustomersExportable_1 = require("./CustomersExportable");
const CustomersImportable_1 = require("./CustomersImportable");
const GetCustomers_service_1 = require("./queries/GetCustomers.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const BulkDeleteCustomers_service_1 = require("./BulkDeleteCustomers.service");
const ValidateBulkDeleteCustomers_service_1 = require("./ValidateBulkDeleteCustomers.service");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const CustomerGLEntries_1 = require("./CustomerGLEntries");
const CustomerGLEntriesStorage_1 = require("./CustomerGLEntriesStorage");
const CustomerGLEntriesSubscriber_1 = require("./subscribers/CustomerGLEntriesSubscriber");
let CustomersModule = class CustomersModule {
};
exports.CustomersModule = CustomersModule;
exports.CustomersModule = CustomersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
        ],
        controllers: [Customers_controller_1.CustomersController],
        providers: [
            ActivateCustomer_service_1.ActivateCustomer,
            CreateCustomer_service_1.CreateCustomer,
            CustomerValidators_service_1.CustomerValidators,
            EditCustomer_service_1.EditCustomer,
            EditOpeningBalanceCustomer_service_1.EditOpeningBalanceCustomer,
            CustomerValidators_service_1.CustomerValidators,
            CreateEditCustomerDTO_service_1.CreateEditCustomerDTO,
            GetCustomer_service_1.GetCustomerService,
            CustomersApplication_service_1.CustomersApplication,
            DeleteCustomer_service_1.DeleteCustomer,
            GetCustomer_service_1.GetCustomerService,
            CustomersExportable_1.CustomersExportable,
            CustomersImportable_1.CustomersImportable,
            GetCustomers_service_1.GetCustomers,
            BulkDeleteCustomers_service_1.BulkDeleteCustomersService,
            ValidateBulkDeleteCustomers_service_1.ValidateBulkDeleteCustomersService,
            CustomerGLEntries_1.CustomerGLEntries,
            CustomerGLEntriesStorage_1.CustomerGLEntriesStorage,
            CustomerGLEntriesSubscriber_1.CustomerWriteGLOpeningBalanceSubscriber,
        ],
    })
], CustomersModule);
//# sourceMappingURL=Customers.module.js.map