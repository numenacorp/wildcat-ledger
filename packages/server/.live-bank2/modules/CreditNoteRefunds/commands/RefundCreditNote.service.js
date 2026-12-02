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
exports.RefundCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../../CreditNotes/constants");
const RefundCreditNote_1 = require("../models/RefundCreditNote");
const ServiceError_1 = require("../../Items/ServiceError");
let RefundCreditNoteService = class RefundCreditNoteService {
    constructor(refundCreditNoteModel) {
        this.refundCreditNoteModel = refundCreditNoteModel;
        this.getCreditNoteRefundOrThrowError = async (refundCreditId) => {
            const refundCreditNote = await this.refundCreditNoteModel()
                .query()
                .findById(refundCreditId);
            if (!refundCreditNote) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.REFUND_CREDIT_NOTE_NOT_FOUND);
            }
            return refundCreditNote;
        };
        this.validateRefundWithdrawwalAccountType = (account) => {
            const supportedTypes = ['bank', 'cash', 'fixed-asset'];
            if (supportedTypes.indexOf(account.accountType) === -1) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_INVALID_TYPE);
            }
        };
    }
};
exports.RefundCreditNoteService = RefundCreditNoteService;
exports.RefundCreditNoteService = RefundCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(RefundCreditNote_1.RefundCreditNote.name)),
    __metadata("design:paramtypes", [Function])
], RefundCreditNoteService);
//# sourceMappingURL=RefundCreditNote.service.js.map