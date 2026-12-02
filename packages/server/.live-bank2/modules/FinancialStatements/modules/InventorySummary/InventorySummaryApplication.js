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
exports.InventorySummaryApplication = void 0;
const common_1 = require("@nestjs/common");
const InventorySummaryService_1 = require("./InventorySummaryService");
const InventorySummaryTableInjectable_1 = require("./InventorySummaryTableInjectable");
const InventorySummaryExportInjectable_1 = require("./InventorySummaryExportInjectable");
const InventorySummaryTablePdf_1 = require("./InventorySummaryTablePdf");
let InventorySummaryApplication = class InventorySummaryApplication {
    constructor(inventorySummaryService, inventorySummaryTable, inventorySummaryExport, inventorySummaryPdf) {
        this.inventorySummaryService = inventorySummaryService;
        this.inventorySummaryTable = inventorySummaryTable;
        this.inventorySummaryExport = inventorySummaryExport;
        this.inventorySummaryPdf = inventorySummaryPdf;
    }
    sheet(query) {
        return this.inventorySummaryService.inventorySummary(query);
    }
    table(query) {
        return this.inventorySummaryTable.table(query);
    }
    csv(query) {
        return this.inventorySummaryExport.csv(query);
    }
    xlsx(query) {
        return this.inventorySummaryExport.xlsx(query);
    }
    pdf(query) {
        return this.inventorySummaryPdf.pdf(query);
    }
};
exports.InventorySummaryApplication = InventorySummaryApplication;
exports.InventorySummaryApplication = InventorySummaryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventorySummaryService_1.InventorySummaryService,
        InventorySummaryTableInjectable_1.InventorySummaryTableInjectable,
        InventorySummaryExportInjectable_1.InventorySummaryExportInjectable,
        InventorySummaryTablePdf_1.InventorySummaryTablePdf])
], InventorySummaryApplication);
//# sourceMappingURL=InventorySummaryApplication.js.map