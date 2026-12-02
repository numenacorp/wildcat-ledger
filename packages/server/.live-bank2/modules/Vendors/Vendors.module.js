"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorsModule = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const ActivateVendor_service_1 = require("./commands/ActivateVendor.service");
const CreateEditVendorDTO_1 = require("./commands/CreateEditVendorDTO");
const CreateVendor_service_1 = require("./commands/CreateVendor.service");
const DeleteVendor_service_1 = require("./commands/DeleteVendor.service");
const EditOpeningBalanceVendor_service_1 = require("./commands/EditOpeningBalanceVendor.service");
const EditVendor_service_1 = require("./commands/EditVendor.service");
const GetVendor_1 = require("./queries/GetVendor");
const VendorValidators_1 = require("./commands/VendorValidators");
const VendorsApplication_service_1 = require("./VendorsApplication.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const Vendors_controller_1 = require("./Vendors.controller");
const GetVendors_service_1 = require("./queries/GetVendors.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const VendorsExportable_1 = require("./VendorsExportable");
const VendorsImportable_1 = require("./VendorsImportable");
const BulkDeleteVendors_service_1 = require("./BulkDeleteVendors.service");
const ValidateBulkDeleteVendors_service_1 = require("./ValidateBulkDeleteVendors.service");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const VendorGLEntries_1 = require("./VendorGLEntries");
const VendorGLEntriesStorage_1 = require("./VendorGLEntriesStorage");
const VendorGLEntriesSubscriber_1 = require("./subscribers/VendorGLEntriesSubscriber");
let VendorsModule = class VendorsModule {
};
exports.VendorsModule = VendorsModule;
exports.VendorsModule = VendorsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
        ],
        controllers: [Vendors_controller_1.VendorsController],
        providers: [
            ActivateVendor_service_1.ActivateVendorService,
            CreateEditVendorDTO_1.CreateEditVendorDTOService,
            CreateVendor_service_1.CreateVendorService,
            EditVendor_service_1.EditVendorService,
            EditOpeningBalanceVendor_service_1.EditOpeningBalanceVendorService,
            GetVendor_1.GetVendorService,
            GetVendors_service_1.GetVendorsService,
            VendorValidators_1.VendorValidators,
            DeleteVendor_service_1.DeleteVendorService,
            VendorsApplication_service_1.VendorsApplication,
            BulkDeleteVendors_service_1.BulkDeleteVendorsService,
            ValidateBulkDeleteVendors_service_1.ValidateBulkDeleteVendorsService,
            VendorsExportable_1.VendorsExportable,
            VendorsImportable_1.VendorsImportable,
            VendorGLEntries_1.VendorGLEntries,
            VendorGLEntriesStorage_1.VendorGLEntriesStorage,
            VendorGLEntriesSubscriber_1.VendorsWriteGLOpeningSubscriber,
        ],
    })
], VendorsModule);
//# sourceMappingURL=Vendors.module.js.map