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
exports.GetBankAccountsService = void 0;
const common_1 = require("@nestjs/common");
const BankAccount_1 = require("../models/BankAccount");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const BankAccountTransformer_1 = require("./BankAccountTransformer");
const accounts_1 = require("../../../constants/accounts");
let GetBankAccountsService = class GetBankAccountsService {
    constructor(dynamicListService, transformer, bankAccountModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.bankAccountModel = bankAccountModel;
    }
    async getBankAccounts(filterDTO) {
        const filter = this.dynamicListService.parseStringifiedFilter(filterDTO);
        const dynamicList = await this.dynamicListService.dynamicList(this.bankAccountModel, filter);
        const accounts = await this.bankAccountModel.query().onBuild((builder) => {
            dynamicList.buildQuery()(builder);
            builder.whereIn('account_type', [
                accounts_1.ACCOUNT_TYPE.BANK,
                accounts_1.ACCOUNT_TYPE.CASH,
                accounts_1.ACCOUNT_TYPE.CREDIT_CARD,
            ]);
            builder.modify('inactiveMode', filter.inactiveMode);
        });
        const transformed = await this.transformer.transform(accounts, new BankAccountTransformer_1.CashflowAccountTransformer());
        return transformed;
    }
};
exports.GetBankAccountsService = GetBankAccountsService;
exports.GetBankAccountsService = GetBankAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BankAccount_1.BankAccount.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Object])
], GetBankAccountsService);
//# sourceMappingURL=GetBankAccounts.service.js.map