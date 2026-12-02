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
exports.VendorGLEntriesStorage = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../Ledger/LedgerStorage.service");
const Account_repository_1 = require("../Accounts/repositories/Account.repository");
const VendorGLEntries_1 = require("./VendorGLEntries");
const Vendor_1 = require("./models/Vendor");
let VendorGLEntriesStorage = class VendorGLEntriesStorage {
    constructor(ledgerStorage, accountRepository, vendorGLEntries, vendorModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.vendorGLEntries = vendorGLEntries;
        this.vendorModel = vendorModel;
        this.writeVendorOpeningBalance = async (vendorId, trx) => {
            const vendor = await this.vendorModel().query(trx).findById(vendorId);
            const expenseAccount = await this.accountRepository.findOrCreateOtherExpensesAccount({}, trx);
            const APAccount = await this.accountRepository.findOrCreateAccountsPayable(vendor.currencyCode, {}, trx);
            const ledger = this.vendorGLEntries.getOpeningBalanceLedger(APAccount.id, expenseAccount.id, vendor);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertVendorOpeningBalance = async (vendorId, trx) => {
            await this.ledgerStorage.deleteByReference(vendorId, 'VendorOpeningBalance', trx);
        };
        this.rewriteVendorOpeningBalance = async (vendorId, trx) => {
            await this.revertVendorOpeningBalance(vendorId, trx);
            await this.writeVendorOpeningBalance(vendorId, trx);
        };
    }
};
exports.VendorGLEntriesStorage = VendorGLEntriesStorage;
exports.VendorGLEntriesStorage = VendorGLEntriesStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository,
        VendorGLEntries_1.VendorGLEntries, Function])
], VendorGLEntriesStorage);
//# sourceMappingURL=VendorGLEntriesStorage.js.map