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
exports.CashflowTablePdfInjectable = void 0;
const common_1 = require("@nestjs/common");
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const CashflowTableInjectable_1 = require("./CashflowTableInjectable");
const constants_1 = require("./constants");
let CashflowTablePdfInjectable = class CashflowTablePdfInjectable {
    constructor(cashflowTable, tableSheetPdf) {
        this.cashflowTable = cashflowTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.cashflowTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, constants_1.HtmlTableCustomCss, query.numberFormat?.showInRed);
    }
};
exports.CashflowTablePdfInjectable = CashflowTablePdfInjectable;
exports.CashflowTablePdfInjectable = CashflowTablePdfInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CashflowTableInjectable_1.CashflowTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], CashflowTablePdfInjectable);
//# sourceMappingURL=CashflowTablePdfInjectable.js.map