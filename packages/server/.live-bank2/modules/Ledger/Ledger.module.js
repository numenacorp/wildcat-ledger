"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerModule = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("./LedgerStorage.service");
const LedgerEntriesStorage_service_1 = require("./LedgerEntriesStorage.service");
const LedgerStorageRevert_service_1 = require("./LedgerStorageRevert.service");
const LedgerContactStorage_service_1 = require("./LedgerContactStorage.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const LedgetAccountStorage_service_1 = require("./LedgetAccountStorage.service");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const Analytics_module_1 = require("../Analytics/Analytics.module");
const Tenancy_module_2 = require("../Tenancy/TenancyModels/Tenancy.module");
const AccountTransactionTrackingCategory_1 = require("../TrackingCategories/models/AccountTransactionTrackingCategory");
const models = [(0, Tenancy_module_2.RegisterTenancyModel)(AccountTransactionTrackingCategory_1.AccountTransactionTrackingCategory)];
let LedgerModule = class LedgerModule {
};
exports.LedgerModule = LedgerModule;
exports.LedgerModule = LedgerModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, Accounts_module_1.AccountsModule, Analytics_module_1.AnalyticsModule, ...models],
        providers: [
            LedgerStorage_service_1.LedgerStorageService,
            LedgerEntriesStorage_service_1.LedgerEntriesStorageService,
            LedgerStorageRevert_service_1.LedgerRevertService,
            LedgerContactStorage_service_1.LedgerContactsBalanceStorage,
            LedgetAccountStorage_service_1.LedegrAccountsStorage,
        ],
        exports: [
            LedgerStorage_service_1.LedgerStorageService,
            LedgerEntriesStorage_service_1.LedgerEntriesStorageService,
            LedgerStorageRevert_service_1.LedgerRevertService,
            LedgetAccountStorage_service_1.LedegrAccountsStorage,
        ],
    })
], LedgerModule);
//# sourceMappingURL=Ledger.module.js.map