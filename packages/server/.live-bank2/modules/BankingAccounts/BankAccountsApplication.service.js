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
exports.BankAccountsApplication = void 0;
const common_1 = require("@nestjs/common");
const DisconnectBankAccount_service_1 = require("./commands/DisconnectBankAccount.service");
const RefreshBankAccount_service_1 = require("./commands/RefreshBankAccount.service");
const ResumeBankAccountFeeds_service_1 = require("./commands/ResumeBankAccountFeeds.service");
const PauseBankAccountFeeds_service_1 = require("./commands/PauseBankAccountFeeds.service");
const GetBankAccounts_1 = require("./queries/GetBankAccounts");
const GetBankAccountSummary_1 = require("./queries/GetBankAccountSummary");
let BankAccountsApplication = class BankAccountsApplication {
    constructor(getBankAccountsService, getBankAccountSummaryService, disconnectBankAccountService, refreshBankAccountService, resumeBankAccountFeedsService, pauseBankAccountFeedsService) {
        this.getBankAccountsService = getBankAccountsService;
        this.getBankAccountSummaryService = getBankAccountSummaryService;
        this.disconnectBankAccountService = disconnectBankAccountService;
        this.refreshBankAccountService = refreshBankAccountService;
        this.resumeBankAccountFeedsService = resumeBankAccountFeedsService;
        this.pauseBankAccountFeedsService = pauseBankAccountFeedsService;
    }
    getBankAccounts(filterDto) {
        return this.getBankAccountsService.getCashflowAccounts(filterDto);
    }
    getBankAccountSumnmary(bankAccountId) {
        return this.getBankAccountSummaryService.getBankAccountSummary(bankAccountId);
    }
    async disconnectBankAccount(bankAccountId) {
        return this.disconnectBankAccountService.disconnectBankAccount(bankAccountId);
    }
    async refreshBankAccount(bankAccountId) {
        return this.refreshBankAccountService.refreshBankAccount(bankAccountId);
    }
    async pauseBankAccount(bankAccountId) {
        return this.pauseBankAccountFeedsService.pauseBankAccountFeeds(bankAccountId);
    }
    async resumeBankAccount(bankAccountId) {
        return this.resumeBankAccountFeedsService.resumeBankAccountFeeds(bankAccountId);
    }
};
exports.BankAccountsApplication = BankAccountsApplication;
exports.BankAccountsApplication = BankAccountsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetBankAccounts_1.GetBankAccountsService,
        GetBankAccountSummary_1.GetBankAccountSummary,
        DisconnectBankAccount_service_1.DisconnectBankAccountService,
        RefreshBankAccount_service_1.RefreshBankAccountService,
        ResumeBankAccountFeeds_service_1.ResumeBankAccountFeedsService,
        PauseBankAccountFeeds_service_1.PauseBankAccountFeeds])
], BankAccountsApplication);
//# sourceMappingURL=BankAccountsApplication.service.js.map