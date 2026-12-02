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
exports.BalanceSheetTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const BalanceSheetInjectable_1 = require("./BalanceSheetInjectable");
const BalanceSheetTable_1 = require("./BalanceSheetTable");
let BalanceSheetTableInjectable = class BalanceSheetTableInjectable {
    constructor(balanceSheetService, i18nService) {
        this.balanceSheetService = balanceSheetService;
        this.i18nService = i18nService;
    }
    async table(filter) {
        const { data, query, meta } = await this.balanceSheetService.balanceSheet(filter);
        const table = new BalanceSheetTable_1.BalanceSheetTable(data, query, this.i18nService);
        return {
            table: {
                columns: table.tableColumns(),
                rows: table.tableRows(),
            },
            query,
            meta,
        };
    }
};
exports.BalanceSheetTableInjectable = BalanceSheetTableInjectable;
exports.BalanceSheetTableInjectable = BalanceSheetTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BalanceSheetInjectable_1.BalanceSheetInjectable,
        nestjs_i18n_1.I18nService])
], BalanceSheetTableInjectable);
//# sourceMappingURL=BalanceSheetTableInjectable.js.map