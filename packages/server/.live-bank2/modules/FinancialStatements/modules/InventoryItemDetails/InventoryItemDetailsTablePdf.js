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
exports.InventoryDetailsTablePdf = void 0;
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const InventoryItemDetailsTableInjectable_1 = require("./InventoryItemDetailsTableInjectable");
const constant_1 = require("./constant");
const common_1 = require("@nestjs/common");
let InventoryDetailsTablePdf = class InventoryDetailsTablePdf {
    constructor(inventoryDetailsTable, tableSheetPdf) {
        this.inventoryDetailsTable = inventoryDetailsTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.inventoryDetailsTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, constant_1.HtmlTableCustomCss, query.numberFormat?.showInRed);
    }
};
exports.InventoryDetailsTablePdf = InventoryDetailsTablePdf;
exports.InventoryDetailsTablePdf = InventoryDetailsTablePdf = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryItemDetailsTableInjectable_1.InventoryDetailsTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], InventoryDetailsTablePdf);
//# sourceMappingURL=InventoryItemDetailsTablePdf.js.map