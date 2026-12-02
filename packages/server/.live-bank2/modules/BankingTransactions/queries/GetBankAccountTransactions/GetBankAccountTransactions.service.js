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
exports.GetBankAccountTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const GetBankAccountTransactionsRepo_service_1 = require("./GetBankAccountTransactionsRepo.service");
const GetBankAccountTransactions_1 = require("./GetBankAccountTransactions");
const nestjs_i18n_1 = require("nestjs-i18n");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let GetBankAccountTransactionsService = class GetBankAccountTransactionsService {
    constructor(getBankAccountTransactionsRepository, i18nService, tenancyContext) {
        this.getBankAccountTransactionsRepository = getBankAccountTransactionsRepository;
        this.i18nService = i18nService;
        this.tenancyContext = tenancyContext;
    }
    async bankAccountTransactions(query) {
        const parsedQuery = {
            ...(0, _utils_1.getBankAccountTransactionsDefaultQuery)(),
            ...query,
        };
        this.getBankAccountTransactionsRepository.setQuery(parsedQuery);
        await this.getBankAccountTransactionsRepository.asyncInit();
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const dateFormat = tenantMetadata?.dateFormat;
        const report = new GetBankAccountTransactions_1.GetBankAccountTransactions(this.getBankAccountTransactionsRepository, parsedQuery, this.i18nService, dateFormat);
        const transactions = report.reportData();
        const pagination = this.getBankAccountTransactionsRepository.pagination;
        return { transactions, pagination };
    }
};
exports.GetBankAccountTransactionsService = GetBankAccountTransactionsService;
exports.GetBankAccountTransactionsService = GetBankAccountTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetBankAccountTransactionsRepo_service_1.GetBankAccountTransactionsRepository,
        nestjs_i18n_1.I18nService,
        TenancyContext_service_1.TenancyContext])
], GetBankAccountTransactionsService);
//# sourceMappingURL=GetBankAccountTransactions.service.js.map