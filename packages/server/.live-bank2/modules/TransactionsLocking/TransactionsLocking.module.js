"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsLockingModule = void 0;
const common_1 = require("@nestjs/common");
const CommandTransactionsLockingService_1 = require("./commands/CommandTransactionsLockingService");
const FinancialTransactionLockingGuard_1 = require("./guards/FinancialTransactionLockingGuard");
const PurchasesTransactionLockingGuard_1 = require("./guards/PurchasesTransactionLockingGuard");
const SalesTransactionLockingGuard_1 = require("./guards/SalesTransactionLockingGuard");
const TransactionsLockingGuard_1 = require("./guards/TransactionsLockingGuard");
const TransactionsLockingRepository_1 = require("./TransactionsLockingRepository");
const FinancialsTransactionLockingGuardSubscriber_1 = require("./subscribers/FinancialsTransactionLockingGuardSubscriber");
const PurchasesTransactionLockingGuardSubscriber_1 = require("./subscribers/PurchasesTransactionLockingGuardSubscriber");
const SalesTransactionLockingGuardSubscriber_1 = require("./subscribers/SalesTransactionLockingGuardSubscriber");
const QueryTransactionsLocking_1 = require("./queries/QueryTransactionsLocking");
const TransactionsLocking_controller_1 = require("./TransactionsLocking.controller");
const Settings_module_1 = require("../Settings/Settings.module");
let TransactionsLockingModule = class TransactionsLockingModule {
};
exports.TransactionsLockingModule = TransactionsLockingModule;
exports.TransactionsLockingModule = TransactionsLockingModule = __decorate([
    (0, common_1.Module)({
        imports: [Settings_module_1.SettingsModule],
        providers: [
            CommandTransactionsLockingService_1.TransactionsLockingService,
            FinancialTransactionLockingGuard_1.FinancialTransactionLocking,
            PurchasesTransactionLockingGuard_1.PurchasesTransactionLockingGuard,
            SalesTransactionLockingGuard_1.SalesTransactionLockingGuard,
            TransactionsLockingGuard_1.TransactionsLockingGuard,
            TransactionsLockingRepository_1.TransactionsLockingRepository,
            FinancialsTransactionLockingGuardSubscriber_1.FinancialTransactionLockingGuardSubscriber,
            PurchasesTransactionLockingGuardSubscriber_1.PurchasesTransactionLockingGuardSubscriber,
            SalesTransactionLockingGuardSubscriber_1.SalesTransactionLockingGuardSubscriber,
            QueryTransactionsLocking_1.QueryTransactionsLocking,
        ],
        controllers: [TransactionsLocking_controller_1.TransactionsLockingController],
    })
], TransactionsLockingModule);
//# sourceMappingURL=TransactionsLocking.module.js.map