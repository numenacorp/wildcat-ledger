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
exports.VendorCreditsActivateWarehousesSubscriber = void 0;
const VendorCreditWarehousesActivate_1 = require("../../Activate/VendorCreditWarehousesActivate");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../../common/events/events");
let VendorCreditsActivateWarehousesSubscriber = class VendorCreditsActivateWarehousesSubscriber {
    constructor(creditsActivateWarehouses) {
        this.creditsActivateWarehouses = creditsActivateWarehouses;
    }
    async updateCreditsWithWarehouseOnActivated({ primaryWarehouse, }) {
        await this.creditsActivateWarehouses.updateCreditsWithWarehouse(primaryWarehouse);
    }
};
exports.VendorCreditsActivateWarehousesSubscriber = VendorCreditsActivateWarehousesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouse.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorCreditsActivateWarehousesSubscriber.prototype, "updateCreditsWithWarehouseOnActivated", null);
exports.VendorCreditsActivateWarehousesSubscriber = VendorCreditsActivateWarehousesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorCreditWarehousesActivate_1.VendorCreditActivateWarehouses])
], VendorCreditsActivateWarehousesSubscriber);
//# sourceMappingURL=VendorCreditWarehousesActivateSubscriber.js.map