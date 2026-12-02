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
exports.VendorsWriteGLOpeningSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const VendorGLEntriesStorage_1 = require("../VendorGLEntriesStorage");
let VendorsWriteGLOpeningSubscriber = class VendorsWriteGLOpeningSubscriber {
    constructor(vendorGLEntriesStorage) {
        this.vendorGLEntriesStorage = vendorGLEntriesStorage;
    }
    async handleWriteOpeningBalanceEntries({ vendor, trx, }) {
        if (vendor.openingBalance) {
            await this.vendorGLEntriesStorage.writeVendorOpeningBalance(vendor.id, trx);
        }
    }
    async handleRevertOpeningBalanceEntries({ vendorId, trx, }) {
        await this.vendorGLEntriesStorage.revertVendorOpeningBalance(vendorId, trx);
    }
    async handleRewriteOpeningEntriesOnChanged({ vendor, trx, }) {
        if (vendor.openingBalance) {
            await this.vendorGLEntriesStorage.rewriteVendorOpeningBalance(vendor.id, trx);
        }
        else {
            await this.vendorGLEntriesStorage.revertVendorOpeningBalance(vendor.id, trx);
        }
    }
};
exports.VendorsWriteGLOpeningSubscriber = VendorsWriteGLOpeningSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorsWriteGLOpeningSubscriber.prototype, "handleWriteOpeningBalanceEntries", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorsWriteGLOpeningSubscriber.prototype, "handleRevertOpeningBalanceEntries", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onOpeningBalanceChanged),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorsWriteGLOpeningSubscriber.prototype, "handleRewriteOpeningEntriesOnChanged", null);
exports.VendorsWriteGLOpeningSubscriber = VendorsWriteGLOpeningSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorGLEntriesStorage_1.VendorGLEntriesStorage])
], VendorsWriteGLOpeningSubscriber);
//# sourceMappingURL=VendorGLEntriesSubscriber.js.map