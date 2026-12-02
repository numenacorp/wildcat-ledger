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
exports.AttachmentsOnBillPayments = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const common_1 = require("@nestjs/common");
const LinkAttachment_1 = require("../LinkAttachment");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let AttachmentsOnBillPayments = class AttachmentsOnBillPayments {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnBillPaymentCreate({ billPaymentDTO, }) {
        if ((0, lodash_1.isEmpty)(billPaymentDTO.attachments)) {
            return;
        }
        const documentKeys = billPaymentDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnBillPaymentCreated({ billPaymentDTO, billPayment, trx, }) {
        if ((0, lodash_1.isEmpty)(billPaymentDTO.attachments))
            return;
        const keys = billPaymentDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'BillPayment', billPayment.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnBillPaymentEdited({ billPaymentDTO, oldBillPayment, trx, }) {
        const keys = billPaymentDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'BillPayment', oldBillPayment.id, trx);
    }
    async handleLinkPresentedKeysOnBillPaymentEdited({ billPaymentDTO, oldBillPayment, trx, }) {
        if ((0, lodash_1.isEmpty)(billPaymentDTO.attachments))
            return;
        const keys = billPaymentDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'BillPayment', oldBillPayment.id, trx);
    }
    async handleUnlinkAttachmentsOnBillPaymentDeleted({ oldBillPayment, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('BillPayment', oldBillPayment.id, trx);
    }
};
exports.AttachmentsOnBillPayments = AttachmentsOnBillPayments;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBillPayments.prototype, "validateAttachmentsOnBillPaymentCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBillPayments.prototype, "handleAttachmentsOnBillPaymentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBillPayments.prototype, "handleUnlinkUnpresentedKeysOnBillPaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBillPayments.prototype, "handleLinkPresentedKeysOnBillPaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBillPayments.prototype, "handleUnlinkAttachmentsOnBillPaymentDeleted", null);
exports.AttachmentsOnBillPayments = AttachmentsOnBillPayments = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnBillPayments);
//# sourceMappingURL=AttachmentsOnPaymentsMade.js.map