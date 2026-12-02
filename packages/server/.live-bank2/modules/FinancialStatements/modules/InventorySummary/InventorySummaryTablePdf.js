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
exports.InventorySummaryTablePdf = void 0;
const common_1 = require("@nestjs/common");
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const InventorySummaryTableInjectable_1 = require("./InventorySummaryTableInjectable");
const constants_1 = require("./constants");
let InventorySummaryTablePdf = class InventorySummaryTablePdf {
    constructor(inventorySummaryTable, tableSheetPdf) {
        this.inventorySummaryTable = inventorySummaryTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.inventorySummaryTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, constants_1.HtmlTableCustomCss, query.numberFormat?.showInRed);
    }
};
exports.InventorySummaryTablePdf = InventorySummaryTablePdf;
exports.InventorySummaryTablePdf = InventorySummaryTablePdf = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventorySummaryTableInjectable_1.InventorySummaryTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], InventorySummaryTablePdf);
//# sourceMappingURL=InventorySummaryTablePdf.js.map