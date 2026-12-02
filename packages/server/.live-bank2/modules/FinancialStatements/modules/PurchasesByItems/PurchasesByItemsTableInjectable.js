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
exports.PurchasesByItemsTableInjectable = void 0;
const PurchasesByItems_service_1 = require("./PurchasesByItems.service");
const PurchasesByItemsTable_1 = require("./PurchasesByItemsTable");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
let PurchasesByItemsTableInjectable = class PurchasesByItemsTableInjectable {
    constructor(purchasesByItemsSheet, i18n) {
        this.purchasesByItemsSheet = purchasesByItemsSheet;
        this.i18n = i18n;
    }
    async table(filter) {
        const { data, query, meta } = await this.purchasesByItemsSheet.purchasesByItems(filter);
        const table = new PurchasesByItemsTable_1.PurchasesByItemsTable(data, this.i18n);
        return {
            table: {
                columns: table.tableColumns(),
                rows: table.tableData(),
            },
            meta,
            query,
        };
    }
};
exports.PurchasesByItemsTableInjectable = PurchasesByItemsTableInjectable;
exports.PurchasesByItemsTableInjectable = PurchasesByItemsTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [PurchasesByItems_service_1.PurchasesByItemsService,
        nestjs_i18n_1.I18nService])
], PurchasesByItemsTableInjectable);
//# sourceMappingURL=PurchasesByItemsTableInjectable.js.map