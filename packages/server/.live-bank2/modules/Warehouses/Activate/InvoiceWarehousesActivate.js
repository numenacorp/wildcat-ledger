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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicesActivateWarehouses = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
let InvoicesActivateWarehouses = class InvoicesActivateWarehouses {
    constructor(saleInvoiceModel, itemEntryModel) {
        this.saleInvoiceModel = saleInvoiceModel;
        this.itemEntryModel = itemEntryModel;
        this.updateInvoicesWithWarehouse = async (primaryWarehouse) => {
            await this.saleInvoiceModel().query().update({
                warehouseId: primaryWarehouse.id,
            });
            await this.itemEntryModel()
                .query()
                .where('referenceType', 'SaleInvoice')
                .update({
                warehouseId: primaryWarehouse.id,
            });
        };
    }
};
exports.InvoicesActivateWarehouses = InvoicesActivateWarehouses;
exports.InvoicesActivateWarehouses = InvoicesActivateWarehouses = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(1, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [Function, Function])
], InvoicesActivateWarehouses);
//# sourceMappingURL=InvoiceWarehousesActivate.js.map