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
const accounts_1 = require("../../../constants/accounts");
const Account_model_1 = require("../../Accounts/models/Account.model");
const BankAccountTransformer_1 = require("../../BankingTransactions/queries/BankAccountTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
let GetBankAccountsService = class GetBankAccountsService {
    constructor(dynamicListService, transformer, accountModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.accountModel = accountModel;
    }
    async getCashflowAccounts(filterDTO) {
        const _filterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            inactiveMode: false,
            ...filterDTO,
        };
        const filter = this.dynamicListService.parseStringifiedFilter(_filterDto);
        const dynamicList = await this.dynamicListService.dynamicList(this.accountModel(), filter);
        const accounts = await this.accountModel()
            .query()
            .onBuild((builder) => {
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
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetBankAccountsService);
//# sourceMappingURL=GetBankAccounts.js.map