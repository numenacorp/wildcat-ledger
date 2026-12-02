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
exports.LandedCostGLEntriesSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const BillLandedCosts_events_1 = require("../BillLandedCosts.events");
const LandedCostGLEntries_service_1 = require("./LandedCostGLEntries.service");
let LandedCostGLEntriesSubscriber = class LandedCostGLEntriesSubscriber {
    constructor(landedCostGLEntries) {
        this.landedCostGLEntries = landedCostGLEntries;
    }
    async writeGLEntriesOnceLandedCostCreated({ billLandedCost, trx, }) {
        await this.landedCostGLEntries.createLandedCostGLEntries(billLandedCost.id, trx);
    }
    async revertGLEntriesOnceLandedCostDeleted({ oldBillLandedCost, trx, }) {
        await this.landedCostGLEntries.revertLandedCostGLEntries(oldBillLandedCost.id, trx);
    }
};
exports.LandedCostGLEntriesSubscriber = LandedCostGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(BillLandedCosts_events_1.billLandedCostEvents.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandedCostGLEntriesSubscriber.prototype, "writeGLEntriesOnceLandedCostCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(BillLandedCosts_events_1.billLandedCostEvents.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandedCostGLEntriesSubscriber.prototype, "revertGLEntriesOnceLandedCostDeleted", null);
exports.LandedCostGLEntriesSubscriber = LandedCostGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LandedCostGLEntries_service_1.LandedCostGLEntriesService])
], LandedCostGLEntriesSubscriber);
//# sourceMappingURL=LandedCostGLEntries.subscriber.js.map