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
exports.GetAccountsService = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const Accounts_types_1 = require("./Accounts.types");
const DynamicList_service_1 = require("../DynamicListing/DynamicList.service");
const Account_transformer_1 = require("./Account.transformer");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const Account_model_1 = require("./models/Account.model");
const Account_repository_1 = require("./repositories/Account.repository");
let GetAccountsService = class GetAccountsService {
    constructor(dynamicListService, transformerService, accountRepository, accountModel) {
        this.dynamicListService = dynamicListService;
        this.transformerService = transformerService;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
    }
    async getAccountsList(filterDto) {
        const parsedFilterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            onlyInactive: false,
            structure: Accounts_types_1.IAccountsStructureType.Tree,
            ...filterDto,
        };
        const filter = this.parseListFilterDTO(parsedFilterDto);
        const dynamicList = await this.dynamicListService.dynamicList(this.accountModel(), filter);
        const accounts = await this.accountModel()
            .query()
            .onBuild((builder) => {
            dynamicList.buildQuery()(builder);
            builder.modify('inactiveMode', filterDto.onlyInactive);
        });
        const accountsGraph = await this.accountRepository.getDependencyGraph();
        const transformedAccounts = await this.transformerService.transform(accounts, new Account_transformer_1.AccountTransformer(), { accountsGraph, structure: parsedFilterDto.structure });
        return {
            accounts: transformedAccounts,
            filterMeta: dynamicList.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetAccountsService = GetAccountsService;
exports.GetAccountsService = GetAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable,
        Account_repository_1.AccountRepository, Function])
], GetAccountsService);
//# sourceMappingURL=GetAccounts.service.js.map