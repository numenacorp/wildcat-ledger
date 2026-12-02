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
exports.InventoryDetailsTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const InventoryItemDetails_service_1 = require("./InventoryItemDetails.service");
const InventoryItemDetailsTable_1 = require("./InventoryItemDetailsTable");
let InventoryDetailsTableInjectable = class InventoryDetailsTableInjectable {
    constructor(inventoryDetails, i18n) {
        this.inventoryDetails = inventoryDetails;
        this.i18n = i18n;
    }
    async table(query) {
        const inventoryDetails = await this.inventoryDetails.inventoryDetails(query);
        const table = new InventoryItemDetailsTable_1.InventoryItemDetailsTable(inventoryDetails, this.i18n);
        return {
            table: {
                rows: table.tableRows(),
                columns: table.tableColumns(),
            },
            query: inventoryDetails.query,
            meta: inventoryDetails.meta,
        };
    }
};
exports.InventoryDetailsTableInjectable = InventoryDetailsTableInjectable;
exports.InventoryDetailsTableInjectable = InventoryDetailsTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryItemDetails_service_1.InventoryDetailsService,
        nestjs_i18n_1.I18nService])
], InventoryDetailsTableInjectable);
//# sourceMappingURL=InventoryItemDetailsTableInjectable.js.map