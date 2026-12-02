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
exports.CreditNoteGLEntriesSubscriber = void 0;
const CreditNoteGLEntries_1 = require("../commands/CreditNoteGLEntries");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let CreditNoteGLEntriesSubscriber = class CreditNoteGLEntriesSubscriber {
    constructor(creditNoteGLEntries) {
        this.creditNoteGLEntries = creditNoteGLEntries;
    }
    async writeGlEntriesOnceCreditNoteCreated({ creditNote, trx, }) {
        if (!creditNote.isPublished)
            return;
        await this.creditNoteGLEntries.createVendorCreditGLEntries(creditNote.id, trx);
    }
    async writeGLEntriesOnceCreditNoteOpened({ creditNote, trx, }) {
        await this.creditNoteGLEntries.createVendorCreditGLEntries(creditNote.id, trx);
    }
    async revertGLEntriesOnceCreditNoteDeleted({ oldCreditNote, creditNoteId, trx: _trx, }) {
        if (!oldCreditNote.isPublished)
            return;
        await this.creditNoteGLEntries.revertVendorCreditGLEntries(creditNoteId);
    }
    async editVendorCreditGLEntriesOnceEdited({ creditNote, trx, }) {
        if (!creditNote.isPublished)
            return;
        await this.creditNoteGLEntries.editVendorCreditGLEntries(creditNote.id, trx);
    }
};
exports.CreditNoteGLEntriesSubscriber = CreditNoteGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteGLEntriesSubscriber.prototype, "writeGlEntriesOnceCreditNoteCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteGLEntriesSubscriber.prototype, "writeGLEntriesOnceCreditNoteOpened", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteGLEntriesSubscriber.prototype, "revertGLEntriesOnceCreditNoteDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteGLEntriesSubscriber.prototype, "editVendorCreditGLEntriesOnceEdited", null);
exports.CreditNoteGLEntriesSubscriber = CreditNoteGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreditNoteGLEntries_1.CreditNoteGLEntries])
], CreditNoteGLEntriesSubscriber);
//# sourceMappingURL=CreditNoteGLEntriesSubscriber.js.map