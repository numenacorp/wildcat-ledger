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
exports.CashflowTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const CashFlowTable_1 = require("./CashFlowTable");
const CashFlowService_1 = require("./CashFlowService");
const nestjs_i18n_1 = require("nestjs-i18n");
let CashflowTableInjectable = class CashflowTableInjectable {
    constructor(cashflowSheet, i18n) {
        this.cashflowSheet = cashflowSheet;
        this.i18n = i18n;
    }
    async table(query) {
        const cashflowDOO = await this.cashflowSheet.cashFlow(query);
        const cashflowTable = new CashFlowTable_1.CashFlowTable(cashflowDOO, this.i18n);
        return {
            table: {
                columns: cashflowTable.tableColumns(),
                rows: cashflowTable.tableRows(),
            },
            query: cashflowDOO.query,
            meta: cashflowDOO.meta,
        };
    }
};
exports.CashflowTableInjectable = CashflowTableInjectable;
exports.CashflowTableInjectable = CashflowTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CashFlowService_1.CashFlowStatementService,
        nestjs_i18n_1.I18nService])
], CashflowTableInjectable);
//# sourceMappingURL=CashflowTableInjectable.js.map