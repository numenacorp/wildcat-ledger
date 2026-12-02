"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditApplyBillsModule = void 0;
const common_1 = require("@nestjs/common");
const ApplyVendorCreditSyncBills_service_1 = require("./command/ApplyVendorCreditSyncBills.service");
const ApplyVendorCreditSyncInvoiced_service_1 = require("./command/ApplyVendorCreditSyncInvoiced.service");
const ApplyVendorCreditSyncBillsSubscriber_1 = require("./subscribers/ApplyVendorCreditSyncBillsSubscriber");
const ApplyVendorCreditSyncInvoicedSubscriber_1 = require("./subscribers/ApplyVendorCreditSyncInvoicedSubscriber");
const DeleteApplyVendorCreditToBill_service_1 = require("./command/DeleteApplyVendorCreditToBill.service");
const ApplyVendorCreditToBills_service_1 = require("./command/ApplyVendorCreditToBills.service");
const GetAppliedBillsToVendorCredit_service_1 = require("./queries/GetAppliedBillsToVendorCredit.service");
const GetVendorCreditToApplyBills_service_1 = require("./queries/GetVendorCreditToApplyBills.service");
const VendorCreditApplyBillsApplication_service_1 = require("./VendorCreditApplyBillsApplication.service");
const VendorCreditApplyBills_controller_1 = require("./VendorCreditApplyBills.controller");
const Bills_module_1 = require("../Bills/Bills.module");
const BillPayments_module_1 = require("../BillPayments/BillPayments.module");
const Items_module_1 = require("../Items/Items.module");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const VendorCredits_module_1 = require("../VendorCredit/VendorCredits.module");
let VendorCreditApplyBillsModule = class VendorCreditApplyBillsModule {
};
exports.VendorCreditApplyBillsModule = VendorCreditApplyBillsModule;
exports.VendorCreditApplyBillsModule = VendorCreditApplyBillsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Bills_module_1.BillsModule,
            BillPayments_module_1.BillPaymentsModule,
            Items_module_1.ItemsModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            VendorCredits_module_1.VendorCreditsModule,
        ],
        providers: [
            ApplyVendorCreditSyncBills_service_1.ApplyVendorCreditSyncBillsService,
            ApplyVendorCreditSyncInvoiced_service_1.ApplyVendorCreditSyncInvoicedService,
            ApplyVendorCreditToBills_service_1.ApplyVendorCreditToBillsService,
            DeleteApplyVendorCreditToBill_service_1.DeleteApplyVendorCreditToBillService,
            GetAppliedBillsToVendorCredit_service_1.GetAppliedBillsToVendorCreditService,
            GetVendorCreditToApplyBills_service_1.GetVendorCreditToApplyBills,
            VendorCreditApplyBillsApplication_service_1.VendorCreditApplyBillsApplicationService,
            ApplyVendorCreditSyncBillsSubscriber_1.ApplyVendorCreditSyncBillsSubscriber,
            ApplyVendorCreditSyncInvoicedSubscriber_1.ApplyVendorCreditSyncInvoicedSubscriber,
        ],
        controllers: [VendorCreditApplyBills_controller_1.VendorCreditApplyBillsController],
    })
], VendorCreditApplyBillsModule);
//# sourceMappingURL=VendorCreditApplyBills.module.js.map