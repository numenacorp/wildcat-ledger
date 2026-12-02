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
exports.CashflowSheetMeta = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const FinancialSheetMeta_1 = require("../../common/FinancialSheetMeta");
let CashflowSheetMeta = class CashflowSheetMeta {
    constructor(financialSheetMeta, i18n) {
        this.financialSheetMeta = financialSheetMeta;
        this.i18n = i18n;
    }
    async meta(query) {
        const meta = await this.financialSheetMeta.meta();
        const formattedToDate = moment(query.toDate).format(meta.dateFormat);
        const formattedFromDate = moment(query.fromDate).format(meta.dateFormat);
        const fromLabel = this.i18n.t('cash_flow_statement.from_date');
        const toLabel = this.i18n.t('cash_flow_statement.to_date');
        const formattedDateRange = `${fromLabel} ${formattedFromDate} | ${toLabel} ${formattedToDate}`;
        const sheetName = this.i18n.t('cash_flow_statement.sheet_name');
        return {
            ...meta,
            sheetName,
            formattedToDate,
            formattedFromDate,
            formattedDateRange,
        };
    }
};
exports.CashflowSheetMeta = CashflowSheetMeta;
exports.CashflowSheetMeta = CashflowSheetMeta = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FinancialSheetMeta_1.FinancialSheetMeta,
        nestjs_i18n_1.I18nService])
], CashflowSheetMeta);
//# sourceMappingURL=CashflowSheetMeta.js.map