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
exports.TransactionsByReferenceService = void 0;
const common_1 = require("@nestjs/common");
const TransactionsByReferenceRepository_1 = require("./TransactionsByReferenceRepository");
const TransactionsByReferenceReport_1 = require("./TransactionsByReferenceReport");
const _utils_1 = require("./_utils");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let TransactionsByReferenceService = class TransactionsByReferenceService {
    constructor(repository, tenancyContext, accountingBasisService) {
        this.repository = repository;
        this.tenancyContext = tenancyContext;
        this.accountingBasisService = accountingBasisService;
    }
    async getTransactionsByReference(query) {
        const filter = {
            ...(0, _utils_1.getTransactionsByReferenceQuery)(),
            ...query,
        };
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const basis = await this.accountingBasisService.resolve(query.basis);
        const transactions = await this.repository.getTransactions(query.referenceId, filter.referenceType, basis);
        const report = new TransactionsByReferenceReport_1.TransactionsByReference(transactions, filter, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: tenantMetadata.dateFormat,
        });
        return {
            transactions: report.reportData(),
        };
    }
};
exports.TransactionsByReferenceService = TransactionsByReferenceService;
exports.TransactionsByReferenceService = TransactionsByReferenceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByReferenceRepository_1.TransactionsByReferenceRepository,
        TenancyContext_service_1.TenancyContext,
        AccountingBasisService_1.AccountingBasisService])
], TransactionsByReferenceService);
//# sourceMappingURL=TransactionsByReference.service.js.map