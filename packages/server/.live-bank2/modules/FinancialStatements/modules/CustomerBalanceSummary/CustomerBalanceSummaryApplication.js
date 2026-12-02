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
exports.CustomerBalanceSummaryApplication = void 0;
const CustomerBalanceSummaryExportInjectable_1 = require("./CustomerBalanceSummaryExportInjectable");
const CustomerBalanceSummaryTableInjectable_1 = require("./CustomerBalanceSummaryTableInjectable");
const CustomerBalanceSummaryService_1 = require("./CustomerBalanceSummaryService");
const CustomerBalanceSummaryPdf_1 = require("./CustomerBalanceSummaryPdf");
const common_1 = require("@nestjs/common");
let CustomerBalanceSummaryApplication = class CustomerBalanceSummaryApplication {
    constructor(customerBalanceSummaryTable, customerBalanceSummaryExport, customerBalanceSummarySheet, customerBalanceSummaryPdf) {
        this.customerBalanceSummaryTable = customerBalanceSummaryTable;
        this.customerBalanceSummaryExport = customerBalanceSummaryExport;
        this.customerBalanceSummarySheet = customerBalanceSummarySheet;
        this.customerBalanceSummaryPdf = customerBalanceSummaryPdf;
    }
    sheet(query) {
        return this.customerBalanceSummarySheet.customerBalanceSummary(query);
    }
    table(query) {
        return this.customerBalanceSummaryTable.table(query);
    }
    xlsx(query) {
        return this.customerBalanceSummaryExport.xlsx(query);
    }
    csv(query) {
        return this.customerBalanceSummaryExport.csv(query);
    }
    pdf(query) {
        return this.customerBalanceSummaryPdf.pdf(query);
    }
};
exports.CustomerBalanceSummaryApplication = CustomerBalanceSummaryApplication;
exports.CustomerBalanceSummaryApplication = CustomerBalanceSummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CustomerBalanceSummaryTableInjectable_1.CustomerBalanceSummaryTableInjectable,
        CustomerBalanceSummaryExportInjectable_1.CustomerBalanceSummaryExportInjectable,
        CustomerBalanceSummaryService_1.CustomerBalanceSummaryService,
        CustomerBalanceSummaryPdf_1.CustomerBalanceSummaryPdf])
], CustomerBalanceSummaryApplication);
//# sourceMappingURL=CustomerBalanceSummaryApplication.js.map