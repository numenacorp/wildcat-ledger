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
exports.ProfitLossSheetExportInjectable = void 0;
const common_1 = require("@nestjs/common");
const TableSheet_1 = require("../../common/TableSheet");
const ProfitLossSheetTableInjectable_1 = require("./ProfitLossSheetTableInjectable");
let ProfitLossSheetExportInjectable = class ProfitLossSheetExportInjectable {
    constructor(profitLossSheetTable) {
        this.profitLossSheetTable = profitLossSheetTable;
    }
    async xlsx(query) {
        const table = await this.profitLossSheetTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToXLSX();
        return tableSheet.convertToBuffer(tableCsv, 'xlsx');
    }
    async csv(query) {
        const table = await this.profitLossSheetTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToCSV();
        return tableCsv;
    }
};
exports.ProfitLossSheetExportInjectable = ProfitLossSheetExportInjectable;
exports.ProfitLossSheetExportInjectable = ProfitLossSheetExportInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ProfitLossSheetTableInjectable_1.ProfitLossSheetTableInjectable])
], ProfitLossSheetExportInjectable);
//# sourceMappingURL=ProfitLossSheetExportInjectable.js.map