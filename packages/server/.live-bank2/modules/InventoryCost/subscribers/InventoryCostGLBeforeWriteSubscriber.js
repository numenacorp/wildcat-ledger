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
exports.InventoryCostGLBeforeWriteSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const InventoryCostGLStorage_service_1 = require("../commands/InventoryCostGLStorage.service");
let InventoryCostGLBeforeWriteSubscriber = class InventoryCostGLBeforeWriteSubscriber {
    constructor(inventoryCostGLStorage) {
        this.inventoryCostGLStorage = inventoryCostGLStorage;
    }
    async revertsInventoryCostGLEntries({ trx, startingDate, }) {
        await this.inventoryCostGLStorage.revertInventoryCostGLEntries(startingDate, trx);
    }
};
exports.InventoryCostGLBeforeWriteSubscriber = InventoryCostGLBeforeWriteSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onCostLotsGLEntriesBeforeWrite),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostGLBeforeWriteSubscriber.prototype, "revertsInventoryCostGLEntries", null);
exports.InventoryCostGLBeforeWriteSubscriber = InventoryCostGLBeforeWriteSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryCostGLStorage_service_1.InventoryCostGLStorage])
], InventoryCostGLBeforeWriteSubscriber);
//# sourceMappingURL=InventoryCostGLBeforeWriteSubscriber.js.map