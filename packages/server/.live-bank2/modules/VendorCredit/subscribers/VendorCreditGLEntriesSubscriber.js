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
exports.VendorCreditGlEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const VendorCreditGLEntries_1 = require("../commands/VendorCreditGLEntries");
const events_1 = require("../../../common/events/events");
let VendorCreditGlEntriesSubscriber = class VendorCreditGlEntriesSubscriber {
    constructor(vendorCreditGLEntries) {
        this.vendorCreditGLEntries = vendorCreditGLEntries;
    }
    async writeGLEntriesOnceVendorCreditCreated({ vendorCredit, trx, }) {
        if (!vendorCredit.isPublished)
            return;
        await this.vendorCreditGLEntries.writeVendorCreditGLEntries(vendorCredit.id, trx);
    }
    async writeGLEntgriesOnceVendorCreditOpened({ vendorCreditId, trx, }) {
        await this.vendorCreditGLEntries.writeVendorCreditGLEntries(vendorCreditId, trx);
    }
    async editGLEntriesOnceVendorCreditEdited({ vendorCredit, trx, }) {
        if (!vendorCredit.isPublished)
            return;
        await this.vendorCreditGLEntries.rewriteVendorCreditGLEntries(vendorCredit.id, trx);
    }
    async revertGLEntriesOnceDeleted({ vendorCreditId, oldVendorCredit, }) {
        if (!oldVendorCredit.isPublished)
            return;
        await this.vendorCreditGLEntries.revertVendorCreditGLEntries(vendorCreditId);
    }
};
exports.VendorCreditGlEntriesSubscriber = VendorCreditGlEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorCreditGlEntriesSubscriber.prototype, "writeGLEntriesOnceVendorCreditCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorCreditGlEntriesSubscriber.prototype, "writeGLEntgriesOnceVendorCreditOpened", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorCreditGlEntriesSubscriber.prototype, "editGLEntriesOnceVendorCreditEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorCreditGlEntriesSubscriber.prototype, "revertGLEntriesOnceDeleted", null);
exports.VendorCreditGlEntriesSubscriber = VendorCreditGlEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorCreditGLEntries_1.VendorCreditGLEntries])
], VendorCreditGlEntriesSubscriber);
//# sourceMappingURL=VendorCreditGLEntriesSubscriber.js.map