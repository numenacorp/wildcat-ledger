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
exports.SendPaymentReceivedMailProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const constants_1 = require("../constants");
const PaymentReceivedMailNotification_1 = require("../commands/PaymentReceivedMailNotification");
let SendPaymentReceivedMailProcessor = class SendPaymentReceivedMailProcessor extends bullmq_1.WorkerHost {
    constructor(sendPaymentReceivedMail, clsService) {
        super();
        this.sendPaymentReceivedMail = sendPaymentReceivedMail;
        this.clsService = clsService;
    }
    async process(job) {
        const { messageOptions, paymentReceivedId, organizationId, userId } = job.data;
        this.clsService.set('organizationId', organizationId);
        this.clsService.set('userId', userId);
        try {
            await this.sendPaymentReceivedMail.sendMail(paymentReceivedId, messageOptions);
        }
        catch (error) {
            console.error('Failed to process payment received mail job:', error);
            throw error;
        }
    }
};
exports.SendPaymentReceivedMailProcessor = SendPaymentReceivedMailProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], SendPaymentReceivedMailProcessor.prototype, "process", null);
exports.SendPaymentReceivedMailProcessor = SendPaymentReceivedMailProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: constants_1.SEND_PAYMENT_RECEIVED_MAIL_QUEUE,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [PaymentReceivedMailNotification_1.SendPaymentReceiveMailNotification,
        nestjs_cls_1.ClsService])
], SendPaymentReceivedMailProcessor);
//# sourceMappingURL=PaymentReceivedMailNotification.processor.js.map