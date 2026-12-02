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
exports.BalanceSheetExportInjectable = void 0;
const common_1 = require("@nestjs/common");
const BalanceSheetTableInjectable_1 = require("./BalanceSheetTableInjectable");
const BalanceSheetPdfInjectable_1 = require("./BalanceSheetPdfInjectable");
const TableSheet_1 = require("../../common/TableSheet");
let BalanceSheetExportInjectable = class BalanceSheetExportInjectable {
    constructor(balanceSheetTable, balanceSheetPdf) {
        this.balanceSheetTable = balanceSheetTable;
        this.balanceSheetPdf = balanceSheetPdf;
    }
    async xlsx(query) {
        const table = await this.balanceSheetTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToXLSX();
        return tableSheet.convertToBuffer(tableCsv, 'xlsx');
    }
    async csv(query) {
        const table = await this.balanceSheetTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToCSV();
        return tableCsv;
    }
    async pdf(query) {
        return this.balanceSheetPdf.pdf(query);
    }
};
exports.BalanceSheetExportInjectable = BalanceSheetExportInjectable;
exports.BalanceSheetExportInjectable = BalanceSheetExportInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BalanceSheetTableInjectable_1.BalanceSheetTableInjectable,
        BalanceSheetPdfInjectable_1.BalanceSheetPdfInjectable])
], BalanceSheetExportInjectable);
//# sourceMappingURL=BalanceSheetExportInjectable.js.map