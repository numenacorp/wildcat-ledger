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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicePaymentsGLEntriesRewrite = void 0;
const async = require("async");
const common_1 = require("@nestjs/common");
const PaymentReceivedGLEntries_1 = require("../PaymentReceived/commands/PaymentReceivedGLEntries");
const PaymentReceivedEntry_1 = require("../PaymentReceived/models/PaymentReceivedEntry");
let InvoicePaymentsGLEntriesRewrite = class InvoicePaymentsGLEntriesRewrite {
    constructor(paymentGLEntries, paymentReceivedEntryModel) {
        this.paymentGLEntries = paymentGLEntries;
        this.paymentReceivedEntryModel = paymentReceivedEntryModel;
        this.rewritePaymentsGLEntriesTask = async ({ paymentId, trx }) => {
            await this.paymentGLEntries.rewritePaymentGLEntries(paymentId, trx);
        };
        this.rewritePaymentsGLEntriesQueue = async (paymentsIds, trx) => {
            const rewritePaymentGL = async.queue(this.rewritePaymentsGLEntriesTask, 10);
            paymentsIds.forEach((paymentId) => {
                rewritePaymentGL.push({ paymentId, trx });
            });
            if (paymentsIds.length > 0) {
                await rewritePaymentGL.drain();
            }
        };
        this.invoicePaymentsGLEntriesRewrite = async (invoiceId, trx) => {
            const invoicePaymentEntries = await this.paymentReceivedEntryModel()
                .query()
                .where('invoiceId', invoiceId);
            const paymentsIds = invoicePaymentEntries.map((e) => e.paymentReceiveId);
            await this.rewritePaymentsGLEntriesQueue(paymentsIds, trx);
        };
    }
};
exports.InvoicePaymentsGLEntriesRewrite = InvoicePaymentsGLEntriesRewrite;
exports.InvoicePaymentsGLEntriesRewrite = InvoicePaymentsGLEntriesRewrite = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PaymentReceivedEntry_1.PaymentReceivedEntry.name)),
    __metadata("design:paramtypes", [PaymentReceivedGLEntries_1.PaymentReceivedGLEntries, Function])
], InvoicePaymentsGLEntriesRewrite);
//# sourceMappingURL=InvoicePaymentsGLRewrite.js.map