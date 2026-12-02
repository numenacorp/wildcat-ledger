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
exports.AttachmentsOnManualJournals = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let AttachmentsOnManualJournals = class AttachmentsOnManualJournals {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnManualJournalCreate({ manualJournalDTO, }) {
        if ((0, lodash_1.isEmpty)(manualJournalDTO.attachments)) {
            return;
        }
        const documentKeys = manualJournalDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnManualJournalCreated({ manualJournalDTO, manualJournal, trx, }) {
        if ((0, lodash_1.isEmpty)(manualJournalDTO.attachments))
            return;
        const keys = manualJournalDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'ManualJournal', manualJournal.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnManualJournalEdited({ manualJournalDTO, manualJournal, trx, }) {
        const keys = manualJournalDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'SaleInvoice', manualJournal.id, trx);
    }
    async handleLinkPresentedKeysOnManualJournalEdited({ manualJournalDTO, oldManualJournal, trx, }) {
        if ((0, lodash_1.isEmpty)(manualJournalDTO.attachments))
            return;
        const keys = manualJournalDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'ManualJournal', oldManualJournal.id, trx);
    }
    async handleUnlinkAttachmentsOnManualJournalDeleted({ oldManualJournal, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('SaleInvoice', oldManualJournal.id, trx);
    }
};
exports.AttachmentsOnManualJournals = AttachmentsOnManualJournals;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnManualJournals.prototype, "validateAttachmentsOnManualJournalCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnManualJournals.prototype, "handleAttachmentsOnManualJournalCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnManualJournals.prototype, "handleUnlinkUnpresentedKeysOnManualJournalEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnManualJournals.prototype, "handleLinkPresentedKeysOnManualJournalEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnManualJournals.prototype, "handleUnlinkAttachmentsOnManualJournalDeleted", null);
exports.AttachmentsOnManualJournals = AttachmentsOnManualJournals = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnManualJournals);
//# sourceMappingURL=AttachmentsOnManualJournals.js.map