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
exports.ProfitLossSheetTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const ProfitLossSheetService_1 = require("./ProfitLossSheetService");
const ProfitLossSheetTable_1 = require("./ProfitLossSheetTable");
const nestjs_i18n_1 = require("nestjs-i18n");
let ProfitLossSheetTableInjectable = class ProfitLossSheetTableInjectable {
    constructor(i18n, profitLossSheet) {
        this.i18n = i18n;
        this.profitLossSheet = profitLossSheet;
    }
    async table(filter) {
        const { data, query, meta } = await this.profitLossSheet.profitLossSheet(filter);
        const table = new ProfitLossSheetTable_1.ProfitLossSheetTable(data, query, this.i18n);
        return {
            table: {
                rows: table.tableRows(),
                columns: table.tableColumns(),
            },
            query,
            meta,
        };
    }
};
exports.ProfitLossSheetTableInjectable = ProfitLossSheetTableInjectable;
exports.ProfitLossSheetTableInjectable = ProfitLossSheetTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_i18n_1.I18nService,
        ProfitLossSheetService_1.ProfitLossSheetService])
], ProfitLossSheetTableInjectable);
//# sourceMappingURL=ProfitLossSheetTableInjectable.js.map