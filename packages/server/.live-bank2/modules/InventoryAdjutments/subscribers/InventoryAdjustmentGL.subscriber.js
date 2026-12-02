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
exports.InventoryAdjustmentsGLSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const InventoryAdjustmentsGLEntries_1 = require("../commands/ledger/InventoryAdjustmentsGLEntries");
const events_1 = require("../../../common/events/events");
let InventoryAdjustmentsGLSubscriber = class InventoryAdjustmentsGLSubscriber {
    constructor(inventoryAdjustmentGL) {
        this.inventoryAdjustmentGL = inventoryAdjustmentGL;
    }
    async handleGLEntriesOnceIncrementAdjustmentCreated({ inventoryAdjustmentId, inventoryAdjustment, trx, }) {
        if (!inventoryAdjustment.isPublished) {
            return;
        }
        if (inventoryAdjustment.type !== 'increment') {
            return;
        }
        await this.inventoryAdjustmentGL.writeAdjustmentGLEntries(inventoryAdjustmentId, trx);
    }
    async rewriteAdjustmentGLEntriesOnceEdited({ inventoryAdjustmentId, inventoryAdjustment, oldInventoryAdjustment, trx, }) {
        if (oldInventoryAdjustment.isPublished) {
            await this.inventoryAdjustmentGL.revertAdjustmentGLEntries(inventoryAdjustmentId, trx);
        }
        if (!inventoryAdjustment.isPublished ||
            inventoryAdjustment.type !== 'increment') {
            return;
        }
        await this.inventoryAdjustmentGL.writeAdjustmentGLEntries(inventoryAdjustmentId, trx);
    }
    async revertAdjustmentGLEntriesOnceDeleted({ inventoryAdjustment, trx, }) {
        if (!inventoryAdjustment.isPublished) {
            return;
        }
        await this.inventoryAdjustmentGL.revertAdjustmentGLEntries(inventoryAdjustment.id, trx);
    }
};
exports.InventoryAdjustmentsGLSubscriber = InventoryAdjustmentsGLSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onQuickCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsGLSubscriber.prototype, "handleGLEntriesOnceIncrementAdjustmentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsGLSubscriber.prototype, "rewriteAdjustmentGLEntriesOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsGLSubscriber.prototype, "revertAdjustmentGLEntriesOnceDeleted", null);
exports.InventoryAdjustmentsGLSubscriber = InventoryAdjustmentsGLSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryAdjustmentsGLEntries_1.InventoryAdjustmentsGLEntries])
], InventoryAdjustmentsGLSubscriber);
//# sourceMappingURL=InventoryAdjustmentGL.subscriber.js.map