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
exports.AttachmentsOnSaleReceipt = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const ValidateAttachments_1 = require("../ValidateAttachments");
const LinkAttachment_1 = require("../LinkAttachment");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnSaleReceipt = class AttachmentsOnSaleReceipt {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnSaleInvoiceCreate({ saleReceiptDTO, }) {
        if ((0, lodash_1.isEmpty)(saleReceiptDTO.attachments)) {
            return;
        }
        const documentKeys = saleReceiptDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnSaleInvoiceCreated({ saleReceiptDTO, saleReceipt, trx, }) {
        if ((0, lodash_1.isEmpty)(saleReceiptDTO.attachments))
            return;
        const keys = saleReceiptDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleReceipt', saleReceipt.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnInvoiceEdited({ saleReceiptDTO, saleReceipt, trx, }) {
        const keys = saleReceiptDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'SaleReceipt', saleReceipt.id, trx);
    }
    async handleLinkPresentedKeysOnInvoiceEdited({ saleReceiptDTO, oldSaleReceipt, trx, }) {
        if ((0, lodash_1.isEmpty)(saleReceiptDTO.attachments))
            return;
        const keys = saleReceiptDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleReceipt', oldSaleReceipt.id, trx);
    }
    async handleUnlinkAttachmentsOnReceiptDeleted({ oldSaleReceipt, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('SaleReceipt', oldSaleReceipt.id, trx);
    }
};
exports.AttachmentsOnSaleReceipt = AttachmentsOnSaleReceipt;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleReceipt.prototype, "validateAttachmentsOnSaleInvoiceCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleReceipt.prototype, "handleAttachmentsOnSaleInvoiceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleReceipt.prototype, "handleUnlinkUnpresentedKeysOnInvoiceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleReceipt.prototype, "handleLinkPresentedKeysOnInvoiceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleReceipt.prototype, "handleUnlinkAttachmentsOnReceiptDeleted", null);
exports.AttachmentsOnSaleReceipt = AttachmentsOnSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnSaleReceipt);
//# sourceMappingURL=AttachmentsOnSaleReceipts.js.map