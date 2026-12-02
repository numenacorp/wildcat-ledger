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
exports.SalesTaxLiabilitySummaryService = void 0;
const SalesTaxLiabilitySummaryRepository_1 = require("./SalesTaxLiabilitySummaryRepository");
const SalesTaxLiabilitySummary_1 = require("./SalesTaxLiabilitySummary");
const SalesTaxLiabilitySummaryMeta_1 = require("./SalesTaxLiabilitySummaryMeta");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const utils_1 = require("./utils");
let SalesTaxLiabilitySummaryService = class SalesTaxLiabilitySummaryService {
    constructor(repository, salesTaxLiabilityMeta, tenancyContext) {
        this.repository = repository;
        this.salesTaxLiabilityMeta = salesTaxLiabilityMeta;
        this.tenancyContext = tenancyContext;
    }
    async salesTaxLiability(query) {
        const filter = (0, utils_1.mergeSalesTaxLiabilityQueryWithDefaults)(query);
        await this.repository.load(filter);
        const meta = await this.salesTaxLiabilityMeta.meta(filter);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const taxLiabilitySummary = new SalesTaxLiabilitySummary_1.SalesTaxLiabilitySummary(filter, this.repository, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        return {
            data: taxLiabilitySummary.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.SalesTaxLiabilitySummaryService = SalesTaxLiabilitySummaryService;
exports.SalesTaxLiabilitySummaryService = SalesTaxLiabilitySummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SalesTaxLiabilitySummaryRepository_1.SalesTaxLiabilitySummaryRepository,
        SalesTaxLiabilitySummaryMeta_1.SalesTaxLiabilitySummaryMeta,
        TenancyContext_service_1.TenancyContext])
], SalesTaxLiabilitySummaryService);
//# sourceMappingURL=SalesTaxLiabilitySummaryService.js.map