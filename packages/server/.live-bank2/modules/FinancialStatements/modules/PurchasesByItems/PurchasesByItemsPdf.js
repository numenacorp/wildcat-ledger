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
exports.PurchasesByItemsPdf = void 0;
const common_1 = require("@nestjs/common");
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const PurchasesByItemsTableInjectable_1 = require("./PurchasesByItemsTableInjectable");
const _types_1 = require("./_types");
let PurchasesByItemsPdf = class PurchasesByItemsPdf {
    constructor(purchasesByItemsTable, tableSheetPdf) {
        this.purchasesByItemsTable = purchasesByItemsTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.purchasesByItemsTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, _types_1.HtmlTableCustomCss, query.numberFormat?.showInRed);
    }
};
exports.PurchasesByItemsPdf = PurchasesByItemsPdf;
exports.PurchasesByItemsPdf = PurchasesByItemsPdf = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [PurchasesByItemsTableInjectable_1.PurchasesByItemsTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], PurchasesByItemsPdf);
//# sourceMappingURL=PurchasesByItemsPdf.js.map