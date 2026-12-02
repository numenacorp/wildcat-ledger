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
exports.SyncItemTaxRateOnEditTaxSubscriber = void 0;
const common_1 = require("@nestjs/common");
const TransactionsHooks_1 = require("../../Tenancy/TenancyDB/TransactionsHooks");
const events_1 = require("../../../common/events/events");
const SyncItemTaxRateOnEditTaxRate_1 = require("../SyncItemTaxRateOnEditTaxRate");
const event_emitter_1 = require("@nestjs/event-emitter");
let SyncItemTaxRateOnEditTaxSubscriber = class SyncItemTaxRateOnEditTaxSubscriber {
    constructor(syncItemRateOnEdit) {
        this.syncItemRateOnEdit = syncItemRateOnEdit;
    }
    async handleSyncNewTaxRateToItemTaxRate({ taxRate, oldTaxRate, trx, }) {
        (0, TransactionsHooks_1.runAfterTransaction)(trx, async () => {
            await this.syncItemRateOnEdit.updateItemPurchaseTaxRate(oldTaxRate.id, taxRate.id);
            await this.syncItemRateOnEdit.updateItemSellTaxRate(oldTaxRate.id, taxRate.id);
        });
    }
};
exports.SyncItemTaxRateOnEditTaxSubscriber = SyncItemTaxRateOnEditTaxSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.taxRates.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncItemTaxRateOnEditTaxSubscriber.prototype, "handleSyncNewTaxRateToItemTaxRate", null);
exports.SyncItemTaxRateOnEditTaxSubscriber = SyncItemTaxRateOnEditTaxSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SyncItemTaxRateOnEditTaxRate_1.SyncItemTaxRateOnEditTaxRate])
], SyncItemTaxRateOnEditTaxSubscriber);
//# sourceMappingURL=SyncItemTaxRateOnEditTaxSubscriber.js.map