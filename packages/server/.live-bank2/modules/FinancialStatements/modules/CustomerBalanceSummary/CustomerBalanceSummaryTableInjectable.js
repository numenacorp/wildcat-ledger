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
exports.CustomerBalanceSummaryTableInjectable = void 0;
const CustomerBalanceSummaryService_1 = require("./CustomerBalanceSummaryService");
const CustomerBalanceSummaryTableRows_1 = require("./CustomerBalanceSummaryTableRows");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
let CustomerBalanceSummaryTableInjectable = class CustomerBalanceSummaryTableInjectable {
    constructor(customerBalanceSummaryService, i18n) {
        this.customerBalanceSummaryService = customerBalanceSummaryService;
        this.i18n = i18n;
    }
    async table(filter) {
        const { data, query, meta } = await this.customerBalanceSummaryService.customerBalanceSummary(filter);
        const table = new CustomerBalanceSummaryTableRows_1.CustomerBalanceSummaryTable(data, filter, this.i18n);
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
exports.CustomerBalanceSummaryTableInjectable = CustomerBalanceSummaryTableInjectable;
exports.CustomerBalanceSummaryTableInjectable = CustomerBalanceSummaryTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CustomerBalanceSummaryService_1.CustomerBalanceSummaryService,
        nestjs_i18n_1.I18nService])
], CustomerBalanceSummaryTableInjectable);
//# sourceMappingURL=CustomerBalanceSummaryTableInjectable.js.map