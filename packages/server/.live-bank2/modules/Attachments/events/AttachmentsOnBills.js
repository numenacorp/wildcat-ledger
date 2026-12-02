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
exports.AttachmentsOnBills = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnBills = class AttachmentsOnBills {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnBillCreate({ billDTO, }) {
        if ((0, lodash_1.isEmpty)(billDTO.attachments)) {
            return;
        }
        const documentKeys = billDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnBillCreated({ bill, billDTO, trx, }) {
        if ((0, lodash_1.isEmpty)(billDTO.attachments))
            return;
        const keys = billDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'Bill', bill.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnBillEdited({ billDTO, bill, trx, }) {
        const keys = billDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'Bill', bill.id, trx);
    }
    async handleLinkPresentedKeysOnBillEdited({ billDTO, oldBill, trx, }) {
        if ((0, lodash_1.isEmpty)(billDTO.attachments))
            return;
        const keys = billDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'Bill', oldBill.id, trx);
    }
    async handleUnlinkAttachmentsOnBillDeleted({ oldBill, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('Bill', oldBill.id, trx);
    }
};
exports.AttachmentsOnBills = AttachmentsOnBills;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBills.prototype, "validateAttachmentsOnBillCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBills.prototype, "handleAttachmentsOnBillCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBills.prototype, "handleUnlinkUnpresentedKeysOnBillEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBills.prototype, "handleLinkPresentedKeysOnBillEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnBills.prototype, "handleUnlinkAttachmentsOnBillDeleted", null);
exports.AttachmentsOnBills = AttachmentsOnBills = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnBills);
//# sourceMappingURL=AttachmentsOnBills.js.map