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
exports.APAgingSummaryTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const APAgingSummaryService_1 = require("./APAgingSummaryService");
const APAgingSummaryTable_1 = require("./APAgingSummaryTable");
let APAgingSummaryTableInjectable = class APAgingSummaryTableInjectable {
    constructor(APAgingSummarySheet, i18nService) {
        this.APAgingSummarySheet = APAgingSummarySheet;
        this.i18nService = i18nService;
    }
    async table(query) {
        const report = await this.APAgingSummarySheet.APAgingSummary(query);
        const table = new APAgingSummaryTable_1.APAgingSummaryTable(report.data, query, this.i18nService);
        return {
            table: {
                columns: table.tableColumns(),
                rows: table.tableRows(),
            },
            meta: report.meta,
            query: report.query,
        };
    }
};
exports.APAgingSummaryTableInjectable = APAgingSummaryTableInjectable;
exports.APAgingSummaryTableInjectable = APAgingSummaryTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [APAgingSummaryService_1.APAgingSummaryService,
        nestjs_i18n_1.I18nService])
], APAgingSummaryTableInjectable);
//# sourceMappingURL=APAgingSummaryTableInjectable.js.map