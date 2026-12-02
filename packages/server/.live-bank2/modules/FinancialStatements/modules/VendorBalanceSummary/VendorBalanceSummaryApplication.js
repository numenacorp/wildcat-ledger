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
exports.VendorBalanceSummaryApplication = void 0;
const VendorBalanceSummaryTableInjectable_1 = require("./VendorBalanceSummaryTableInjectable");
const VendorBalanceSummaryExportInjectable_1 = require("./VendorBalanceSummaryExportInjectable");
const VendorBalanceSummaryService_1 = require("./VendorBalanceSummaryService");
const VendorBalanceSummaryPdf_1 = require("./VendorBalanceSummaryPdf");
const common_1 = require("@nestjs/common");
let VendorBalanceSummaryApplication = class VendorBalanceSummaryApplication {
    constructor(vendorBalanceSummaryTable, vendorBalanceSummarySheet, vendorBalanceSummaryExport, vendorBalanceSummaryPdf) {
        this.vendorBalanceSummaryTable = vendorBalanceSummaryTable;
        this.vendorBalanceSummarySheet = vendorBalanceSummarySheet;
        this.vendorBalanceSummaryExport = vendorBalanceSummaryExport;
        this.vendorBalanceSummaryPdf = vendorBalanceSummaryPdf;
    }
    sheet(query) {
        return this.vendorBalanceSummarySheet.vendorBalanceSummary(query);
    }
    table(query) {
        return this.vendorBalanceSummaryTable.table(query);
    }
    xlsx(query) {
        return this.vendorBalanceSummaryExport.xlsx(query);
    }
    csv(query) {
        return this.vendorBalanceSummaryExport.csv(query);
    }
    pdf(query) {
        return this.vendorBalanceSummaryPdf.pdf(query);
    }
};
exports.VendorBalanceSummaryApplication = VendorBalanceSummaryApplication;
exports.VendorBalanceSummaryApplication = VendorBalanceSummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorBalanceSummaryTableInjectable_1.VendorBalanceSummaryTableInjectable,
        VendorBalanceSummaryService_1.VendorBalanceSummaryService,
        VendorBalanceSummaryExportInjectable_1.VendorBalanceSummaryExportInjectable,
        VendorBalanceSummaryPdf_1.VendorBalanceSummaryPdf])
], VendorBalanceSummaryApplication);
//# sourceMappingURL=VendorBalanceSummaryApplication.js.map