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
exports.BillGLEntries = void 0;
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const Bill_1 = require("../models/Bill");
const common_1 = require("@nestjs/common");
const BillsGL_1 = require("./BillsGL");
const BillLandedCostsBridge_1 = require("../integrations/BillLandedCostsBridge");
let BillGLEntries = class BillGLEntries {
    constructor(ledgerStorage, accountRepository, landedCostsBridge, billModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.landedCostsBridge = landedCostsBridge;
        this.billModel = billModel;
        this.writeBillGLEntries = async (billId, trx) => {
            const bill = await this.billModel()
                .query(trx)
                .findById(billId)
                .withGraphFetched('entries.item');
            const itemAllocatedCosts = await this.landedCostsBridge.getItemAllocatedCosts(billId, trx);
            const landedCostLedgerEntries = await this.landedCostsBridge.getLandedCostLedgerEntries(billId, trx);
            const APAccount = await this.accountRepository.findOrCreateAccountsPayable(bill.currencyCode, {}, trx);
            const taxPayableAccount = await this.accountRepository.findOrCreateTaxPayable({}, trx);
            const otherExpensesAccount = await this.accountRepository.findOrCreateOtherExpensesAccount({}, trx);
            const purchaseDiscountAccount = await this.accountRepository.findOrCreatePurchaseDiscountAccount({}, trx);
            const billLedger = new BillsGL_1.BillGL(bill, itemAllocatedCosts, landedCostLedgerEntries)
                .setPayableAccountId(APAccount.id)
                .setTaxPayableAccountId(taxPayableAccount.id)
                .setPurchaseDiscountAccountId(purchaseDiscountAccount.id)
                .setOtherExpensesAccountId(otherExpensesAccount.id)
                .getBillLedger();
            await this.ledgerStorage.commit(billLedger, trx);
        };
        this.revertBillGLEntries = async (billId, trx) => {
            await this.ledgerStorage.deleteByReference(billId, 'Bill', trx);
        };
        this.rewriteBillGLEntries = async (billId, trx) => {
            await this.revertBillGLEntries(billId, trx);
            await this.writeBillGLEntries(billId, trx);
        };
    }
};
exports.BillGLEntries = BillGLEntries;
exports.BillGLEntries = BillGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository,
        BillLandedCostsBridge_1.BillLandedCostsBridge, Function])
], BillGLEntries);
//# sourceMappingURL=BillsGLEntries.js.map