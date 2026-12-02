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
exports.CustomerGLEntriesStorage = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../Ledger/LedgerStorage.service");
const Account_repository_1 = require("../Accounts/repositories/Account.repository");
const CustomerGLEntries_1 = require("./CustomerGLEntries");
const Customer_1 = require("./models/Customer");
const Account_model_1 = require("../Accounts/models/Account.model");
let CustomerGLEntriesStorage = class CustomerGLEntriesStorage {
    constructor(ledgerStorage, accountRepository, customerGLEntries, accountModel, customerModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.customerGLEntries = customerGLEntries;
        this.accountModel = accountModel;
        this.customerModel = customerModel;
        this.writeCustomerOpeningBalance = async (customerId, trx) => {
            const customer = await this.customerModel().query(trx).findById(customerId);
            const incomeAccount = await this.accountModel()
                .query(trx)
                .findOne({ slug: 'other-income' });
            const ARAccount = await this.accountRepository.findOrCreateAccountReceivable(customer.currencyCode, {}, trx);
            const ledger = this.customerGLEntries.getCustomerOpeningLedger(ARAccount.id, incomeAccount.id, customer);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertCustomerOpeningBalance = async (customerId, trx) => {
            await this.ledgerStorage.deleteByReference(customerId, 'CustomerOpeningBalance', trx);
        };
        this.rewriteCustomerOpeningBalance = async (customerId, trx) => {
            await this.revertCustomerOpeningBalance(customerId, trx);
            await this.writeCustomerOpeningBalance(customerId, trx);
        };
    }
};
exports.CustomerGLEntriesStorage = CustomerGLEntriesStorage;
exports.CustomerGLEntriesStorage = CustomerGLEntriesStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(4, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository,
        CustomerGLEntries_1.CustomerGLEntries, Function, Function])
], CustomerGLEntriesStorage);
//# sourceMappingURL=CustomerGLEntriesStorage.js.map