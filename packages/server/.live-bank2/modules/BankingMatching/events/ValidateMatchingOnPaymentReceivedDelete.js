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
exports.ValidateMatchingOnPaymentReceivedDeleteSubscriber = void 0;
const common_1 = require("@nestjs/common");
const ValidateTransactionsMatched_service_1 = require("../commands/ValidateTransactionsMatched.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let ValidateMatchingOnPaymentReceivedDeleteSubscriber = class ValidateMatchingOnPaymentReceivedDeleteSubscriber {
    constructor(validateNoMatchingLinkedService) {
        this.validateNoMatchingLinkedService = validateNoMatchingLinkedService;
    }
    async validateMatchingOnPaymentReceivedDeleting({ oldPaymentReceive, trx, }) {
        await this.validateNoMatchingLinkedService.validateTransactionNoMatchLinking('PaymentReceive', oldPaymentReceive.id, trx);
    }
};
exports.ValidateMatchingOnPaymentReceivedDeleteSubscriber = ValidateMatchingOnPaymentReceivedDeleteSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ValidateMatchingOnPaymentReceivedDeleteSubscriber.prototype, "validateMatchingOnPaymentReceivedDeleting", null);
exports.ValidateMatchingOnPaymentReceivedDeleteSubscriber = ValidateMatchingOnPaymentReceivedDeleteSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ValidateTransactionsMatched_service_1.ValidateTransactionMatched])
], ValidateMatchingOnPaymentReceivedDeleteSubscriber);
//# sourceMappingURL=ValidateMatchingOnPaymentReceivedDelete.js.map