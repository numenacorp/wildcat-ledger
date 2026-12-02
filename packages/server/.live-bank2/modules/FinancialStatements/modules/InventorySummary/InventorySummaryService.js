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
exports.InventorySummaryService = void 0;
const common_1 = require("@nestjs/common");
const InventorySummaryRepository_1 = require("./InventorySummaryRepository");
const InventorySummary_1 = require("./InventorySummary");
const InventorySummaryMeta_1 = require("./InventorySummaryMeta");
const constants_1 = require("./constants");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let InventorySummaryService = class InventorySummaryService {
    constructor(inventorySummaryRepository, inventorySummaryMeta, tenancyContext) {
        this.inventorySummaryRepository = inventorySummaryRepository;
        this.inventorySummaryMeta = inventorySummaryMeta;
        this.tenancyContext = tenancyContext;
    }
    async inventorySummary(query) {
        const filter = {
            ...(0, constants_1.getInventorySummaryDefaultQuery)(),
            ...query,
        };
        this.inventorySummaryRepository.setFilter(filter);
        await this.inventorySummaryRepository.asyncInit();
        const [meta, tenantMetadata] = await Promise.all([
            this.inventorySummaryMeta.meta(filter),
            this.tenancyContext.getTenantMetadata(),
        ]);
        const report = new InventorySummary_1.InventorySummaryReport(filter, this.inventorySummaryRepository, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        return {
            data: report.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.InventorySummaryService = InventorySummaryService;
exports.InventorySummaryService = InventorySummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventorySummaryRepository_1.InventorySummaryRepository,
        InventorySummaryMeta_1.InventorySummaryMeta,
        TenancyContext_service_1.TenancyContext])
], InventorySummaryService);
//# sourceMappingURL=InventorySummaryService.js.map