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
exports.SendCreditNoteMailProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const CreditNotes_types_1 = require("../types/CreditNotes.types");
const SendCreditNoteMail_1 = require("../commands/SendCreditNoteMail");
const nestjs_cls_1 = require("nestjs-cls");
let SendCreditNoteMailProcessor = class SendCreditNoteMailProcessor extends bullmq_1.WorkerHost {
    constructor(sendCreditNoteMailService, clsService) {
        super();
        this.sendCreditNoteMailService = sendCreditNoteMailService;
        this.clsService = clsService;
    }
    async process(job) {
        const { creditNoteId, messageOptions, organizationId, userId } = job.data;
        this.clsService.set('organizationId', organizationId);
        this.clsService.set('userId', userId);
        try {
            await this.sendCreditNoteMailService.sendMail(creditNoteId, messageOptions);
        }
        catch (error) {
            console.error('Failed to process credit note mail job:', error);
            throw error;
        }
    }
};
exports.SendCreditNoteMailProcessor = SendCreditNoteMailProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], SendCreditNoteMailProcessor.prototype, "process", null);
exports.SendCreditNoteMailProcessor = SendCreditNoteMailProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: CreditNotes_types_1.SendCreditNoteMailQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [SendCreditNoteMail_1.SendCreditNoteMail,
        nestjs_cls_1.ClsService])
], SendCreditNoteMailProcessor);
//# sourceMappingURL=SendCreditNoteMail.processor.js.map