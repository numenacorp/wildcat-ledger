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
exports.InventoryDetailsMetaInjectable = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const nestjs_i18n_1 = require("nestjs-i18n");
const FinancialSheetMeta_1 = require("../../common/FinancialSheetMeta");
let InventoryDetailsMetaInjectable = class InventoryDetailsMetaInjectable {
    constructor(financialSheetMeta, i18n) {
        this.financialSheetMeta = financialSheetMeta;
        this.i18n = i18n;
    }
    async meta(query) {
        const commonMeta = await this.financialSheetMeta.meta();
        const formattedFromDate = moment(query.fromDate).format(commonMeta.dateFormat);
        const formattedToDay = moment(query.toDate).format(commonMeta.dateFormat);
        const fromLabel = this.i18n.t('financial_sheet.from_date');
        const toLabel = this.i18n.t('financial_sheet.to_date');
        const formattedDateRange = `${fromLabel} ${formattedFromDate} | ${toLabel} ${formattedToDay}`;
        const sheetName = this.i18n.t('inventory_item_details.sheet_name');
        return {
            ...commonMeta,
            sheetName,
            formattedFromDate,
            formattedToDay,
            formattedDateRange,
        };
    }
};
exports.InventoryDetailsMetaInjectable = InventoryDetailsMetaInjectable;
exports.InventoryDetailsMetaInjectable = InventoryDetailsMetaInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FinancialSheetMeta_1.FinancialSheetMeta,
        nestjs_i18n_1.I18nService])
], InventoryDetailsMetaInjectable);
//# sourceMappingURL=InventoryItemDetailsMeta.js.map