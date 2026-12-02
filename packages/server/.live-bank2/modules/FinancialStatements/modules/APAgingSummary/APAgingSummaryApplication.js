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
exports.APAgingSummaryApplication = void 0;
const common_1 = require("@nestjs/common");
const APAgingSummaryExportInjectable_1 = require("./APAgingSummaryExportInjectable");
const APAgingSummaryTableInjectable_1 = require("./APAgingSummaryTableInjectable");
const APAgingSummaryService_1 = require("./APAgingSummaryService");
const APAgingSummaryPdfInjectable_1 = require("./APAgingSummaryPdfInjectable");
let APAgingSummaryApplication = class APAgingSummaryApplication {
    constructor(APAgingSummaryTable, APAgingSummaryExport, APAgingSummarySheet, APAgingSumaryPdf) {
        this.APAgingSummaryTable = APAgingSummaryTable;
        this.APAgingSummaryExport = APAgingSummaryExport;
        this.APAgingSummarySheet = APAgingSummarySheet;
        this.APAgingSumaryPdf = APAgingSumaryPdf;
    }
    sheet(query) {
        return this.APAgingSummarySheet.APAgingSummary(query);
    }
    table(query) {
        return this.APAgingSummaryTable.table(query);
    }
    csv(query) {
        return this.APAgingSummaryExport.csv(query);
    }
    xlsx(query) {
        return this.APAgingSummaryExport.xlsx(query);
    }
    pdf(query) {
        return this.APAgingSumaryPdf.pdf(query);
    }
};
exports.APAgingSummaryApplication = APAgingSummaryApplication;
exports.APAgingSummaryApplication = APAgingSummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [APAgingSummaryTableInjectable_1.APAgingSummaryTableInjectable,
        APAgingSummaryExportInjectable_1.APAgingSummaryExportInjectable,
        APAgingSummaryService_1.APAgingSummaryService,
        APAgingSummaryPdfInjectable_1.APAgingSummaryPdfInjectable])
], APAgingSummaryApplication);
//# sourceMappingURL=APAgingSummaryApplication.js.map