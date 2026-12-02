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
exports.CashflowSheetApplication = void 0;
const CashflowExportInjectable_1 = require("./CashflowExportInjectable");
const CashFlowService_1 = require("./CashFlowService");
const CashflowTableInjectable_1 = require("./CashflowTableInjectable");
const CashflowTablePdfInjectable_1 = require("./CashflowTablePdfInjectable");
const common_1 = require("@nestjs/common");
let CashflowSheetApplication = class CashflowSheetApplication {
    constructor(cashflowExport, cashflowSheet, cashflowTable, cashflowPdf) {
        this.cashflowExport = cashflowExport;
        this.cashflowSheet = cashflowSheet;
        this.cashflowTable = cashflowTable;
        this.cashflowPdf = cashflowPdf;
    }
    async sheet(query) {
        return this.cashflowSheet.cashFlow(query);
    }
    async table(query) {
        return this.cashflowTable.table(query);
    }
    async xlsx(query) {
        return this.cashflowExport.xlsx(query);
    }
    async csv(query) {
        return this.cashflowExport.csv(query);
    }
    async pdf(query) {
        return this.cashflowPdf.pdf(query);
    }
};
exports.CashflowSheetApplication = CashflowSheetApplication;
exports.CashflowSheetApplication = CashflowSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CashflowExportInjectable_1.CashflowExportInjectable,
        CashFlowService_1.CashFlowStatementService,
        CashflowTableInjectable_1.CashflowTableInjectable,
        CashflowTablePdfInjectable_1.CashflowTablePdfInjectable])
], CashflowSheetApplication);
//# sourceMappingURL=CashflowSheetApplication.js.map