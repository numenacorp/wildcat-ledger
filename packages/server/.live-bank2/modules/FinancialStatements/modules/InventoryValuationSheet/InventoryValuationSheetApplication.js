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
exports.InventoryValuationSheetApplication = void 0;
const InventoryValuationSheetService_1 = require("./InventoryValuationSheetService");
const InventoryValuationSheetTableInjectable_1 = require("./InventoryValuationSheetTableInjectable");
const InventoryValuationSheetExportable_1 = require("./InventoryValuationSheetExportable");
const InventoryValuationSheetPdf_1 = require("./InventoryValuationSheetPdf");
const common_1 = require("@nestjs/common");
let InventoryValuationSheetApplication = class InventoryValuationSheetApplication {
    constructor(inventoryValuationSheet, inventoryValuationTable, inventoryValuationExport, inventoryValuationPdf) {
        this.inventoryValuationSheet = inventoryValuationSheet;
        this.inventoryValuationTable = inventoryValuationTable;
        this.inventoryValuationExport = inventoryValuationExport;
        this.inventoryValuationPdf = inventoryValuationPdf;
    }
    sheet(query) {
        return this.inventoryValuationSheet.inventoryValuationSheet(query);
    }
    table(query) {
        return this.inventoryValuationTable.table(query);
    }
    xlsx(query) {
        return this.inventoryValuationExport.xlsx(query);
    }
    csv(query) {
        return this.inventoryValuationExport.csv(query);
    }
    pdf(query) {
        return this.inventoryValuationPdf.pdf(query);
    }
};
exports.InventoryValuationSheetApplication = InventoryValuationSheetApplication;
exports.InventoryValuationSheetApplication = InventoryValuationSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryValuationSheetService_1.InventoryValuationSheetService,
        InventoryValuationSheetTableInjectable_1.InventoryValuationSheetTableInjectable,
        InventoryValuationSheetExportable_1.InventoryValuationSheetExportable,
        InventoryValuationSheetPdf_1.InventoryValuationSheetPdf])
], InventoryValuationSheetApplication);
//# sourceMappingURL=InventoryValuationSheetApplication.js.map