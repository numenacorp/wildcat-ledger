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
exports.LedgerContactsBalanceStorage = void 0;
const async = require("async");
const accounts_1 = require("../../constants/accounts");
const common_1 = require("@nestjs/common");
const Contact_1 = require("../Contacts/models/Contact");
const Account_model_1 = require("../Accounts/models/Account.model");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const Ledger_1 = require("./Ledger");
let LedgerContactsBalanceStorage = class LedgerContactsBalanceStorage {
    constructor(tenancyContext, contactModel, accountModel) {
        this.tenancyContext = tenancyContext;
        this.contactModel = contactModel;
        this.accountModel = accountModel;
        this.saveContactsBalance = async (ledger, trx) => {
            const balanceLedger = ledger.filter(Ledger_1.isEntryAffectingBalance);
            const saveContactsBalanceQueue = async.queue(this.saveContactBalanceTask, 10);
            const effectedContactsIds = balanceLedger.getContactsIds();
            await Promise.all(effectedContactsIds.map((contactId) => saveContactsBalanceQueue.pushAsync({
                contactId,
                ledger: balanceLedger,
                trx,
            })));
        };
        this.saveContactBalanceTask = async (task) => {
            const { contactId, ledger, trx } = task;
            await this.saveContactBalance(ledger, contactId, trx);
        };
        this.filterARAPLedgerEntris = async (trx) => {
            const ARAPAccounts = await this.accountModel()
                .query(trx)
                .whereIn('accountType', [
                accounts_1.ACCOUNT_TYPE.ACCOUNTS_RECEIVABLE,
                accounts_1.ACCOUNT_TYPE.ACCOUNTS_PAYABLE,
            ]);
            const ARAPAccountsIds = ARAPAccounts.map((a) => a.id);
            return (entry) => {
                return ARAPAccountsIds.indexOf(entry.accountId) !== -1;
            };
        };
        this.saveContactBalance = async (ledger, contactId, trx) => {
            const contact = await this.contactModel().query(trx).findById(contactId);
            const tenant = await this.tenancyContext.getTenant(true);
            const isForeignContact = contact.currencyCode !== tenant?.metadata.baseCurrency;
            const filterARAPLedgerEntris = await this.filterARAPLedgerEntris(trx);
            const contactLedger = ledger
                .whereContactId(contactId)
                .filter(filterARAPLedgerEntris);
            const closingBalance = isForeignContact
                ? contactLedger
                    .whereCurrencyCode(contact.currencyCode)
                    .getForeignClosingBalance()
                : contactLedger.getClosingBalance();
            await this.changeContactBalance(contactId, closingBalance, trx);
        };
        this.changeContactBalance = (contactId, change, trx) => {
            return this.contactModel()
                .query(trx)
                .changeAmount({ id: contactId }, 'balance', change);
        };
    }
};
exports.LedgerContactsBalanceStorage = LedgerContactsBalanceStorage;
exports.LedgerContactsBalanceStorage = LedgerContactsBalanceStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Contact_1.Contact.name)),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext, Function, Function])
], LedgerContactsBalanceStorage);
//# sourceMappingURL=LedgerContactStorage.service.js.map