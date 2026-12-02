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
exports.AttachmentsOnCreditNote = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const common_1 = require("@nestjs/common");
const LinkAttachment_1 = require("../LinkAttachment");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let AttachmentsOnCreditNote = class AttachmentsOnCreditNote {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnCreditNoteCreate({ creditNoteDTO, }) {
        if ((0, lodash_1.isEmpty)(creditNoteDTO.attachments)) {
            return;
        }
        const documentKeys = creditNoteDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnCreditNoteCreated({ creditNote, creditNoteDTO, trx, }) {
        if ((0, lodash_1.isEmpty)(creditNoteDTO.attachments))
            return;
        const keys = creditNoteDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'CreditNote', creditNote.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnCreditNoteEdited({ creditNoteEditDTO, oldCreditNote, trx, }) {
        const keys = creditNoteEditDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'CreditNote', oldCreditNote.id, trx);
    }
    async handleLinkPresentedKeysOnCreditNoteEdited({ creditNoteEditDTO, oldCreditNote, trx, }) {
        if ((0, lodash_1.isEmpty)(creditNoteEditDTO.attachments))
            return;
        const keys = creditNoteEditDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'CreditNote', oldCreditNote.id, trx);
    }
    async handleUnlinkAttachmentsOnCreditNoteDeleted({ oldCreditNote, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('CreditNote', oldCreditNote.id, trx);
    }
};
exports.AttachmentsOnCreditNote = AttachmentsOnCreditNote;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnCreditNote.prototype, "validateAttachmentsOnCreditNoteCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnCreditNote.prototype, "handleAttachmentsOnCreditNoteCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnCreditNote.prototype, "handleUnlinkUnpresentedKeysOnCreditNoteEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnCreditNote.prototype, "handleLinkPresentedKeysOnCreditNoteEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnCreditNote.prototype, "handleUnlinkAttachmentsOnCreditNoteDeleted", null);
exports.AttachmentsOnCreditNote = AttachmentsOnCreditNote = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnCreditNote);
//# sourceMappingURL=AttachmentsOnCreditNote.js.map