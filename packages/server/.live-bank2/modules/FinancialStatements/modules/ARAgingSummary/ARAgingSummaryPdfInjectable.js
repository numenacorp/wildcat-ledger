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
exports.ARAgingSummaryPdfInjectable = void 0;
const common_1 = require("@nestjs/common");
const ARAgingSummaryTableInjectable_1 = require("./ARAgingSummaryTableInjectable");
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const _constants_1 = require("../AgingSummary/_constants");
let ARAgingSummaryPdfInjectable = class ARAgingSummaryPdfInjectable {
    constructor(ARAgingSummaryTable, tableSheetPdf) {
        this.ARAgingSummaryTable = ARAgingSummaryTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.ARAgingSummaryTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, _constants_1.HtmlTableCss, query.numberFormat?.showInRed);
    }
};
exports.ARAgingSummaryPdfInjectable = ARAgingSummaryPdfInjectable;
exports.ARAgingSummaryPdfInjectable = ARAgingSummaryPdfInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ARAgingSummaryTableInjectable_1.ARAgingSummaryTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], ARAgingSummaryPdfInjectable);
//# sourceMappingURL=ARAgingSummaryPdfInjectable.js.map