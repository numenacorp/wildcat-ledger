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
exports.CustomerBalanceSummaryExportInjectable = void 0;
const common_1 = require("@nestjs/common");
const CustomerBalanceSummaryTableInjectable_1 = require("./CustomerBalanceSummaryTableInjectable");
const TableSheet_1 = require("../../common/TableSheet");
let CustomerBalanceSummaryExportInjectable = class CustomerBalanceSummaryExportInjectable {
    constructor(customerBalanceSummaryTable) {
        this.customerBalanceSummaryTable = customerBalanceSummaryTable;
    }
    async xlsx(query) {
        const table = await this.customerBalanceSummaryTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToXLSX();
        return tableSheet.convertToBuffer(tableCsv, 'xlsx');
    }
    async csv(query) {
        const table = await this.customerBalanceSummaryTable.table(query);
        const tableSheet = new TableSheet_1.TableSheet(table.table);
        const tableCsv = tableSheet.convertToCSV();
        return tableCsv;
    }
};
exports.CustomerBalanceSummaryExportInjectable = CustomerBalanceSummaryExportInjectable;
exports.CustomerBalanceSummaryExportInjectable = CustomerBalanceSummaryExportInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CustomerBalanceSummaryTableInjectable_1.CustomerBalanceSummaryTableInjectable])
], CustomerBalanceSummaryExportInjectable);
//# sourceMappingURL=CustomerBalanceSummaryExportInjectable.js.map