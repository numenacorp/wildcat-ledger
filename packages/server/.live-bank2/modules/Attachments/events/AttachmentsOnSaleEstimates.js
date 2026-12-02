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
exports.AttachmentsOnSaleEstimates = void 0;
const lodash_1 = require("lodash");
const ValidateAttachments_1 = require("../ValidateAttachments");
const common_1 = require("@nestjs/common");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let AttachmentsOnSaleEstimates = class AttachmentsOnSaleEstimates {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnSaleEstimateCreated({ estimateDTO, }) {
        if ((0, lodash_1.isEmpty)(estimateDTO.attachments)) {
            return;
        }
        const documentKeys = estimateDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnSaleEstimateCreated({ saleEstimateDTO, saleEstimate, trx, }) {
        if ((0, lodash_1.isEmpty)(saleEstimateDTO.attachments))
            return;
        const keys = saleEstimateDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleEstimate', saleEstimate.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnSaleEstimateEdited({ estimateDTO, oldSaleEstimate, trx, }) {
        const keys = estimateDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'SaleEstimate', oldSaleEstimate.id, trx);
    }
    async handleLinkPresentedKeysOnSaleEstimateEdited({ estimateDTO, oldSaleEstimate, trx, }) {
        if ((0, lodash_1.isEmpty)(estimateDTO.attachments))
            return;
        const keys = estimateDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'SaleEstimate', oldSaleEstimate.id, trx);
    }
    async handleUnlinkAttachmentsOnSaleEstimateDelete({ oldSaleEstimate, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('SaleEstimate', oldSaleEstimate.id, trx);
    }
};
exports.AttachmentsOnSaleEstimates = AttachmentsOnSaleEstimates;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleEstimates.prototype, "validateAttachmentsOnSaleEstimateCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleEstimates.prototype, "handleAttachmentsOnSaleEstimateCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleEstimates.prototype, "handleUnlinkUnpresentedKeysOnSaleEstimateEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleEstimates.prototype, "handleLinkPresentedKeysOnSaleEstimateEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnSaleEstimates.prototype, "handleUnlinkAttachmentsOnSaleEstimateDelete", null);
exports.AttachmentsOnSaleEstimates = AttachmentsOnSaleEstimates = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnSaleEstimates);
//# sourceMappingURL=AttachmentsOnSaleEstimates.js.map