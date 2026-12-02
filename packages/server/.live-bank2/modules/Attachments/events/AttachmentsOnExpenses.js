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
exports.AttachmentsOnExpenses = void 0;
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const ValidateAttachments_1 = require("../ValidateAttachments");
const UnlinkAttachment_1 = require("../UnlinkAttachment");
const LinkAttachment_1 = require("../LinkAttachment");
const events_1 = require("../../../common/events/events");
let AttachmentsOnExpenses = class AttachmentsOnExpenses {
    constructor(linkAttachmentService, unlinkAttachmentService, validateDocuments) {
        this.linkAttachmentService = linkAttachmentService;
        this.unlinkAttachmentService = unlinkAttachmentService;
        this.validateDocuments = validateDocuments;
    }
    async validateAttachmentsOnExpenseCreate({ expenseDTO, }) {
        if ((0, lodash_1.isEmpty)(expenseDTO.attachments)) {
            return;
        }
        const documentKeys = expenseDTO?.attachments?.map((a) => a.key);
        await this.validateDocuments.validate(documentKeys);
    }
    async handleAttachmentsOnExpenseCreated({ expenseDTO, expense, trx, }) {
        if ((0, lodash_1.isEmpty)(expenseDTO.attachments))
            return;
        const keys = expenseDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'Expense', expense.id, trx);
    }
    async handleUnlinkUnpresentedKeysOnExpenseEdited({ expenseDTO, expense, trx, }) {
        const keys = expenseDTO.attachments?.map((attachment) => attachment.key);
        await this.unlinkAttachmentService.unlinkUnpresentedKeys(keys, 'Expense', expense.id, trx);
    }
    async handleLinkPresentedKeysOnExpenseEdited({ expenseDTO, oldExpense, trx, }) {
        if ((0, lodash_1.isEmpty)(expenseDTO.attachments))
            return;
        const keys = expenseDTO.attachments?.map((attachment) => attachment.key);
        await this.linkAttachmentService.bulkLink(keys, 'Expense', oldExpense.id, trx);
    }
    async handleUnlinkAttachmentsOnExpenseDeleted({ oldExpense, trx, }) {
        await this.unlinkAttachmentService.unlinkAllModelKeys('Expense', oldExpense.id, trx);
    }
};
exports.AttachmentsOnExpenses = AttachmentsOnExpenses;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnExpenses.prototype, "validateAttachmentsOnExpenseCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnExpenses.prototype, "handleAttachmentsOnExpenseCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnExpenses.prototype, "handleUnlinkUnpresentedKeysOnExpenseEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnExpenses.prototype, "handleLinkPresentedKeysOnExpenseEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsOnExpenses.prototype, "handleUnlinkAttachmentsOnExpenseDeleted", null);
exports.AttachmentsOnExpenses = AttachmentsOnExpenses = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        ValidateAttachments_1.ValidateAttachments])
], AttachmentsOnExpenses);
//# sourceMappingURL=AttachmentsOnExpenses.js.map