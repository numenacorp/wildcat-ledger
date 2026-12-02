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
exports.PaymentMadeBranchValidateSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const ValidateBranchExistance_1 = require("../../integrations/ValidateBranchExistance");
const events_1 = require("../../../../common/events/events");
let PaymentMadeBranchValidateSubscriber = class PaymentMadeBranchValidateSubscriber {
    constructor(validateBranchExistance) {
        this.validateBranchExistance = validateBranchExistance;
    }
    async validateBranchExistanceOnPaymentCreating({ billPaymentDTO, }) {
        await this.validateBranchExistance.validateTransactionBranchWhenActive(billPaymentDTO.branchId);
    }
    async validateBranchExistanceOnPaymentEditing({ billPaymentDTO, }) {
        await this.validateBranchExistance.validateTransactionBranchWhenActive(billPaymentDTO.branchId);
    }
};
exports.PaymentMadeBranchValidateSubscriber = PaymentMadeBranchValidateSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentMadeBranchValidateSubscriber.prototype, "validateBranchExistanceOnPaymentCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentMadeBranchValidateSubscriber.prototype, "validateBranchExistanceOnPaymentEditing", null);
exports.PaymentMadeBranchValidateSubscriber = PaymentMadeBranchValidateSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ValidateBranchExistance_1.ValidateBranchExistance])
], PaymentMadeBranchValidateSubscriber);
//# sourceMappingURL=PaymentMadeBranchSubscriber.js.map