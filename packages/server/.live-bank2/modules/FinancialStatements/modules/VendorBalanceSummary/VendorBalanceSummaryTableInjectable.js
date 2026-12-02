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
exports.VendorBalanceSummaryTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const VendorBalanceSummaryTableRows_1 = require("./VendorBalanceSummaryTableRows");
const VendorBalanceSummaryService_1 = require("./VendorBalanceSummaryService");
const nestjs_i18n_1 = require("nestjs-i18n");
let VendorBalanceSummaryTableInjectable = class VendorBalanceSummaryTableInjectable {
    constructor(vendorBalanceSummarySheet, i18n) {
        this.vendorBalanceSummarySheet = vendorBalanceSummarySheet;
        this.i18n = i18n;
    }
    async table(query) {
        const { data, meta } = await this.vendorBalanceSummarySheet.vendorBalanceSummary(query);
        const table = new VendorBalanceSummaryTableRows_1.VendorBalanceSummaryTable(data, query, this.i18n);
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
exports.VendorBalanceSummaryTableInjectable = VendorBalanceSummaryTableInjectable;
exports.VendorBalanceSummaryTableInjectable = VendorBalanceSummaryTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorBalanceSummaryService_1.VendorBalanceSummaryService,
        nestjs_i18n_1.I18nService])
], VendorBalanceSummaryTableInjectable);
//# sourceMappingURL=VendorBalanceSummaryTableInjectable.js.map