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
exports.TrialBalanceSheetPdfInjectable = void 0;
const TableSheetPdf_1 = require("../../common/TableSheetPdf");
const TrialBalanceSheetTableInjectable_1 = require("./TrialBalanceSheetTableInjectable");
const _constants_1 = require("./_constants");
const common_1 = require("@nestjs/common");
let TrialBalanceSheetPdfInjectable = class TrialBalanceSheetPdfInjectable {
    constructor(trialBalanceSheetTable, tableSheetPdf) {
        this.trialBalanceSheetTable = trialBalanceSheetTable;
        this.tableSheetPdf = tableSheetPdf;
    }
    async pdf(query) {
        const table = await this.trialBalanceSheetTable.table(query);
        return this.tableSheetPdf.convertToPdf(table.table, table.meta.organizationName, table.meta.sheetName, table.meta.formattedDateRange, _constants_1.HtmlTableCustomCss, query.numberFormat?.showInRed);
    }
};
exports.TrialBalanceSheetPdfInjectable = TrialBalanceSheetPdfInjectable;
exports.TrialBalanceSheetPdfInjectable = TrialBalanceSheetPdfInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TrialBalanceSheetTableInjectable_1.TrialBalanceSheetTableInjectable,
        TableSheetPdf_1.TableSheetPdf])
], TrialBalanceSheetPdfInjectable);
//# sourceMappingURL=TrialBalanceSheetPdfInjectsable.js.map