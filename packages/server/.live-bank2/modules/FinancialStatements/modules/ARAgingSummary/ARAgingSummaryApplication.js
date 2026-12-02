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
exports.ARAgingSummaryApplication = void 0;
const common_1 = require("@nestjs/common");
const ARAgingSummaryTableInjectable_1 = require("./ARAgingSummaryTableInjectable");
const ARAgingSummaryExportInjectable_1 = require("./ARAgingSummaryExportInjectable");
const ARAgingSummaryService_1 = require("./ARAgingSummaryService");
const ARAgingSummaryPdfInjectable_1 = require("./ARAgingSummaryPdfInjectable");
let ARAgingSummaryApplication = class ARAgingSummaryApplication {
    constructor(ARAgingSummaryTable, ARAgingSummaryExport, ARAgingSummarySheet, ARAgingSummaryPdf) {
        this.ARAgingSummaryTable = ARAgingSummaryTable;
        this.ARAgingSummaryExport = ARAgingSummaryExport;
        this.ARAgingSummarySheet = ARAgingSummarySheet;
        this.ARAgingSummaryPdf = ARAgingSummaryPdf;
    }
    sheet(query) {
        return this.ARAgingSummarySheet.ARAgingSummary(query);
    }
    table(query) {
        return this.ARAgingSummaryTable.table(query);
    }
    xlsx(query) {
        return this.ARAgingSummaryExport.xlsx(query);
    }
    csv(query) {
        return this.ARAgingSummaryExport.csv(query);
    }
    pdf(query) {
        return this.ARAgingSummaryPdf.pdf(query);
    }
};
exports.ARAgingSummaryApplication = ARAgingSummaryApplication;
exports.ARAgingSummaryApplication = ARAgingSummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ARAgingSummaryTableInjectable_1.ARAgingSummaryTableInjectable,
        ARAgingSummaryExportInjectable_1.ARAgingSummaryExportInjectable,
        ARAgingSummaryService_1.ARAgingSummaryService,
        ARAgingSummaryPdfInjectable_1.ARAgingSummaryPdfInjectable])
], ARAgingSummaryApplication);
//# sourceMappingURL=ARAgingSummaryApplication.js.map