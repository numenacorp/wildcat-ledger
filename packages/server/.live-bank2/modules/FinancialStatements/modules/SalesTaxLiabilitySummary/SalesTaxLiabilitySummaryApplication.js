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
exports.SalesTaxLiabilitySummaryApplication = void 0;
const SalesTaxLiabilitySummaryTableInjectable_1 = require("./SalesTaxLiabilitySummaryTableInjectable");
const SalesTaxLiabilitySummaryExportInjectable_1 = require("./SalesTaxLiabilitySummaryExportInjectable");
const SalesTaxLiabilitySummaryService_1 = require("./SalesTaxLiabilitySummaryService");
const SalesTaxLiabiltiySummaryPdf_1 = require("./SalesTaxLiabiltiySummaryPdf");
const common_1 = require("@nestjs/common");
let SalesTaxLiabilitySummaryApplication = class SalesTaxLiabilitySummaryApplication {
    constructor(salesTaxLiabilitySheet, salesTaxLiabilityExport, salesTaxLiabilityTable, salesTaxLiabiltiyPdf) {
        this.salesTaxLiabilitySheet = salesTaxLiabilitySheet;
        this.salesTaxLiabilityExport = salesTaxLiabilityExport;
        this.salesTaxLiabilityTable = salesTaxLiabilityTable;
        this.salesTaxLiabiltiyPdf = salesTaxLiabiltiyPdf;
    }
    sheet(query) {
        return this.salesTaxLiabilitySheet.salesTaxLiability(query);
    }
    table(query) {
        return this.salesTaxLiabilityTable.table(query);
    }
    xlsx(query) {
        return this.salesTaxLiabilityExport.xlsx(query);
    }
    csv(query) {
        return this.salesTaxLiabilityExport.csv(query);
    }
    pdf(query) {
        return this.salesTaxLiabiltiyPdf.pdf(query);
    }
};
exports.SalesTaxLiabilitySummaryApplication = SalesTaxLiabilitySummaryApplication;
exports.SalesTaxLiabilitySummaryApplication = SalesTaxLiabilitySummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SalesTaxLiabilitySummaryService_1.SalesTaxLiabilitySummaryService,
        SalesTaxLiabilitySummaryExportInjectable_1.SalesTaxLiabilitySummaryExportInjectable,
        SalesTaxLiabilitySummaryTableInjectable_1.SalesTaxLiabilitySummaryTableInjectable,
        SalesTaxLiabiltiySummaryPdf_1.SalesTaxLiabiltiySummaryPdf])
], SalesTaxLiabilitySummaryApplication);
//# sourceMappingURL=SalesTaxLiabilitySummaryApplication.js.map