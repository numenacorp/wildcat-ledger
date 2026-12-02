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
exports.PurchasesByItemsApplication = void 0;
const common_1 = require("@nestjs/common");
const PurchasesByItemsExport_1 = require("./PurchasesByItemsExport");
const PurchasesByItemsTableInjectable_1 = require("./PurchasesByItemsTableInjectable");
const PurchasesByItems_service_1 = require("./PurchasesByItems.service");
const PurchasesByItemsPdf_1 = require("./PurchasesByItemsPdf");
let PurchasesByItemsApplication = class PurchasesByItemsApplication {
    constructor(purchasesByItemsSheetService, purchasesByItemsTableService, purchasesByItemsExportService, purchasesByItemsPdfService) {
        this.purchasesByItemsSheetService = purchasesByItemsSheetService;
        this.purchasesByItemsTableService = purchasesByItemsTableService;
        this.purchasesByItemsExportService = purchasesByItemsExportService;
        this.purchasesByItemsPdfService = purchasesByItemsPdfService;
    }
    sheet(query) {
        return this.purchasesByItemsSheetService.purchasesByItems(query);
    }
    table(query) {
        return this.purchasesByItemsTableService.table(query);
    }
    csv(query) {
        return this.purchasesByItemsExportService.csv(query);
    }
    xlsx(query) {
        return this.purchasesByItemsExportService.xlsx(query);
    }
    pdf(filter) {
        return this.purchasesByItemsPdfService.pdf(filter);
    }
};
exports.PurchasesByItemsApplication = PurchasesByItemsApplication;
exports.PurchasesByItemsApplication = PurchasesByItemsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [PurchasesByItems_service_1.PurchasesByItemsService,
        PurchasesByItemsTableInjectable_1.PurchasesByItemsTableInjectable,
        PurchasesByItemsExport_1.PurchasesByItemsExport,
        PurchasesByItemsPdf_1.PurchasesByItemsPdf])
], PurchasesByItemsApplication);
//# sourceMappingURL=PurchasesByItemsApplication.js.map