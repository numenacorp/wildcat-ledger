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
exports.InventoryItemDetailsApplication = void 0;
const InventoryItemDetailsExportInjectable_1 = require("./InventoryItemDetailsExportInjectable");
const InventoryItemDetailsTableInjectable_1 = require("./InventoryItemDetailsTableInjectable");
const InventoryItemDetails_service_1 = require("./InventoryItemDetails.service");
const InventoryItemDetailsTablePdf_1 = require("./InventoryItemDetailsTablePdf");
const common_1 = require("@nestjs/common");
let InventoryItemDetailsApplication = class InventoryItemDetailsApplication {
    constructor(inventoryDetailsExport, inventoryDetailsTable, inventoryDetails, inventoryDetailsPdf) {
        this.inventoryDetailsExport = inventoryDetailsExport;
        this.inventoryDetailsTable = inventoryDetailsTable;
        this.inventoryDetails = inventoryDetails;
        this.inventoryDetailsPdf = inventoryDetailsPdf;
    }
    sheet(query) {
        return this.inventoryDetails.inventoryDetails(query);
    }
    table(query) {
        return this.inventoryDetailsTable.table(query);
    }
    xlsx(query) {
        return this.inventoryDetailsExport.xlsx(query);
    }
    csv(query) {
        return this.inventoryDetailsExport.csv(query);
    }
    pdf(query) {
        return this.inventoryDetailsPdf.pdf(query);
    }
};
exports.InventoryItemDetailsApplication = InventoryItemDetailsApplication;
exports.InventoryItemDetailsApplication = InventoryItemDetailsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryItemDetailsExportInjectable_1.InventoryItemDetailsExportInjectable,
        InventoryItemDetailsTableInjectable_1.InventoryDetailsTableInjectable,
        InventoryItemDetails_service_1.InventoryDetailsService,
        InventoryItemDetailsTablePdf_1.InventoryDetailsTablePdf])
], InventoryItemDetailsApplication);
//# sourceMappingURL=InventoryItemDetailsApplication.js.map