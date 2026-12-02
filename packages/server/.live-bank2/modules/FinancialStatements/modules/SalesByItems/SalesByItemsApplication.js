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
exports.SalesByItemsApplication = void 0;
const common_1 = require("@nestjs/common");
const SalesByItemsService_1 = require("./SalesByItemsService");
const SalesByItemsTableInjectable_1 = require("./SalesByItemsTableInjectable");
const SalesByItemsExport_1 = require("./SalesByItemsExport");
const SalesByItemsPdfInjectable_1 = require("./SalesByItemsPdfInjectable");
let SalesByItemsApplication = class SalesByItemsApplication {
    constructor(salesByItemsSheet, salesByItemsTable, salesByItemsExport, salesByItemsPdf) {
        this.salesByItemsSheet = salesByItemsSheet;
        this.salesByItemsTable = salesByItemsTable;
        this.salesByItemsExport = salesByItemsExport;
        this.salesByItemsPdf = salesByItemsPdf;
    }
    sheet(filter) {
        return this.salesByItemsSheet.salesByItems(filter);
    }
    table(filter) {
        return this.salesByItemsTable.table(filter);
    }
    csv(filter) {
        return this.salesByItemsExport.csv(filter);
    }
    xlsx(filter) {
        return this.salesByItemsExport.xlsx(filter);
    }
    pdf(query) {
        return this.salesByItemsPdf.pdf(query);
    }
};
exports.SalesByItemsApplication = SalesByItemsApplication;
exports.SalesByItemsApplication = SalesByItemsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SalesByItemsService_1.SalesByItemsReportService,
        SalesByItemsTableInjectable_1.SalesByItemsTableInjectable,
        SalesByItemsExport_1.SalesByItemsExport,
        SalesByItemsPdfInjectable_1.SalesByItemsPdfInjectable])
], SalesByItemsApplication);
//# sourceMappingURL=SalesByItemsApplication.js.map