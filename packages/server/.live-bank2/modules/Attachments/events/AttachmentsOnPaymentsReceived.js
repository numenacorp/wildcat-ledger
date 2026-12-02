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
exports.AttachmentsOnPaymentsReceived = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnPaymentsReceived = class AttachmentsOnPaymentsReceived {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnPaymentCreate({ paymentReceiveDTO, }) {
        if ((0, lodash_1.isEmpty)(paymentReceiveDTO.attachments)) {
            return;
        }
        const documentKeys = paymentReceiveDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnPaymentCreated({ paymentReceiveDTO, paymentReceive, trx, }) {
        if ((0, lodash_1.isEmpty)(paymentReceiveDTO.attachments))
            return;
        const keys = paymentReceiveDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'PaymentReceived', paymentReceive.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnPaymentEdited({ paymentReceiveDTO, oldPaymentReceive, trx, }) {
        const keys = paymentReceiveDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'PaymentReceived', oldPaymentReceive.id, trx);
    }
    async handleLinkPresentedKeysOnPaymentEdited({ paymentReceiveDTO, oldPaymentReceive, trx, }) {
        if ((0, lodash_1.isEmpty)(paymentReceiveDTO.attachments))
            return;
        const keys = paymentReceiveDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'PaymentReceived', oldPaymentReceive.id, trx);
    }
    async handleUnlinkAttachmentsOnPaymentDelete({ oldPaymentReceive, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('PaymentReceived', oldPaymentReceive.id, trx);
    }
};
exports.AttachmentsOnPaymentsReceived = AttachmentsOnPaymentsReceived;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnPaymentsReceived.prototype, "validateAttachmentsOnPaymentCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnPaymentsReceived.prototype, "handleAttachmentsOnPaymentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnPaymentsReceived.prototype, "handleUnlinkUnpresentedKeysOnPaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnPaymentsReceived.prototype, "handleLinkPresentedKeysOnPaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnPaymentsReceived.prototype, "handleUnlinkAttachmentsOnPaymentDelete", null);
exports.AttachmentsOnPaymentsReceived = AttachmentsOnPaymentsReceived = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnPaymentsReceived);
//# sourceMappingURL=AttachmentsOnPaymentsReceived.js.map