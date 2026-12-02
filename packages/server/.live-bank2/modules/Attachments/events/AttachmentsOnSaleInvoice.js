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
exports.AttachmentsOnSaleInvoiceCreated = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const ValidateAttachments_1 = require("../ValidateAttachments");
const LinkAttachment_1 = require("../LinkAttachment");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnSaleInvoiceCreated = class AttachmentsOnSaleInvoiceCreated {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnSaleInvoiceCreate({ saleInvoiceDTO, }) {
        if ((0, lodash_1.isEmpty)(saleInvoiceDTO.attachments)) {
            return;
        }
        const documentKeys = saleInvoiceDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnSaleInvoiceCreated({ saleInvoiceDTO, saleInvoice, trx, }) {
        if ((0, lodash_1.isEmpty)(saleInvoiceDTO.attachments))
            return;
        const keys = saleInvoiceDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleInvoice', saleInvoice.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnInvoiceEdited({ saleInvoiceDTO, saleInvoice, trx, }) {
        const keys = saleInvoiceDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'SaleInvoice', saleInvoice.id, trx);
    }
    async handleLinkPresentedKeysOnInvoiceEdited({ saleInvoiceDTO, oldSaleInvoice, trx, }) {
        if ((0, lodash_1.isEmpty)(saleInvoiceDTO.attachments))
            return;
        const keys = saleInvoiceDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleInvoice', oldSaleInvoice.id, trx);
    }
    async handleUnlinkAttachmentsOnInvoiceDeleted({ oldSaleInvoice, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('SaleInvoice', oldSaleInvoice.id, trx);
    }
};
exports.AttachmentsOnSaleInvoiceCreated = AttachmentsOnSaleInvoiceCreated;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleInvoiceCreated.prototype, "validateAttachmentsOnSaleInvoiceCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleInvoiceCreated.prototype, "handleAttachmentsOnSaleInvoiceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleInvoiceCreated.prototype, "handleUnlinkUnpresentedKeysOnInvoiceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleInvoiceCreated.prototype, "handleLinkPresentedKeysOnInvoiceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleInvoiceCreated.prototype, "handleUnlinkAttachmentsOnInvoiceDeleted", null);
exports.AttachmentsOnSaleInvoiceCreated = AttachmentsOnSaleInvoiceCreated = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnSaleInvoiceCreated);
//# sourceMappingURL=AttachmentsOnSaleInvoice.js.map