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
exports.ManualJournalWriteGLSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const ManualJournalGLEntries_1 = require("./ManualJournalGLEntries");
const AutoIncrementManualJournal_service_1 = require("./AutoIncrementManualJournal.service");
const events_1 = require("../../../common/events/events");
let ManualJournalWriteGLSubscriber = class ManualJournalWriteGLSubscriber {
    constructor(manualJournalGLEntries, manualJournalAutoIncrement) {
        this.manualJournalGLEntries = manualJournalGLEntries;
        this.manualJournalAutoIncrement = manualJournalAutoIncrement;
    }
    async handleWriteJournalEntriesOnCreated({ manualJournal, trx, }) {
        if (!manualJournal.publishedAt)
            return;
        await this.manualJournalGLEntries.createManualJournalGLEntries(manualJournal.id, trx);
    }
    async handleJournalNumberIncrement({}) {
        await this.manualJournalAutoIncrement.incrementNextJournalNumber();
    }
    async handleRewriteJournalEntriesOnEdited({ manualJournal, trx, }) {
        if (manualJournal.publishedAt) {
            await this.manualJournalGLEntries.editManualJournalGLEntries(manualJournal.id, trx);
        }
    }
    async handleWriteJournalEntriesOnPublished({ manualJournal, trx, }) {
        await this.manualJournalGLEntries.createManualJournalGLEntries(manualJournal.id, trx);
    }
    async handleRevertJournalEntries({ manualJournalId, trx, }) {
        await this.manualJournalGLEntries.revertManualJournalGLEntries(manualJournalId, trx);
    }
};
exports.ManualJournalWriteGLSubscriber = ManualJournalWriteGLSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalWriteGLSubscriber.prototype, "handleWriteJournalEntriesOnCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalWriteGLSubscriber.prototype, "handleJournalNumberIncrement", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalWriteGLSubscriber.prototype, "handleRewriteJournalEntriesOnEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalWriteGLSubscriber.prototype, "handleWriteJournalEntriesOnPublished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalWriteGLSubscriber.prototype, "handleRevertJournalEntries", null);
exports.ManualJournalWriteGLSubscriber = ManualJournalWriteGLSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ManualJournalGLEntries_1.ManualJournalGLEntries,
        AutoIncrementManualJournal_service_1.AutoIncrementManualJournal])
], ManualJournalWriteGLSubscriber);
//# sourceMappingURL=ManualJournalGLEntriesSubscriber.js.map