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
exports.AttachmentsOnVendorCredits = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnVendorCredits = class AttachmentsOnVendorCredits {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnVendorCreditCreate({ vendorCreditCreateDTO, }) {
        if ((0, lodash_1.isEmpty)(vendorCreditCreateDTO.attachments)) {
            return;
        }
        const documentKeys = vendorCreditCreateDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnVendorCreditCreated({ vendorCreditCreateDTO, vendorCredit, trx, }) {
        if ((0, lodash_1.isEmpty)(vendorCreditCreateDTO.attachments))
            return;
        const keys = vendorCreditCreateDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'VendorCredit', vendorCredit.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnVendorCreditEdited({ vendorCreditDTO, oldVendorCredit, trx, }) {
        const keys = vendorCreditDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'VendorCredit', oldVendorCredit.id, trx);
    }
    async handleLinkPresentedKeysOnVendorCreditEdited({ vendorCreditDTO, oldVendorCredit, trx, }) {
        if ((0, lodash_1.isEmpty)(vendorCreditDTO.attachments))
            return;
        const keys = vendorCreditDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'VendorCredit', oldVendorCredit.id, trx);
    }
    async handleUnlinkAttachmentsOnVendorCreditDeleted({ oldVendorCredit, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('VendorCredit', oldVendorCredit.id, trx);
    }
};
exports.AttachmentsOnVendorCredits = AttachmentsOnVendorCredits;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnVendorCredits.prototype, "validateAttachmentsOnVendorCreditCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnVendorCredits.prototype, "handleAttachmentsOnVendorCreditCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnVendorCredits.prototype, "handleUnlinkUnpresentedKeysOnVendorCreditEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnVendorCredits.prototype, "handleLinkPresentedKeysOnVendorCreditEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnVendorCredits.prototype, "handleUnlinkAttachmentsOnVendorCreditDeleted", null);
exports.AttachmentsOnVendorCredits = AttachmentsOnVendorCredits = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnVendorCredits);
//# sourceMappingURL=AttachmentsOnVendorCredits.js.map