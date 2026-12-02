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
exports.GetRefundCreditNoteTransaction = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const RefundCreditNote_1 = require("../models/RefundCreditNote");
const RefundCreditNoteTransformer_1 = require("../../CreditNotes/queries/RefundCreditNoteTransformer");
let GetRefundCreditNoteTransaction = class GetRefundCreditNoteTransaction {
    constructor(transformer, refundCreditNoteModel) {
        this.transformer = transformer;
        this.refundCreditNoteModel = refundCreditNoteModel;
    }
    async getRefundCreditTransaction(refundCreditId) {
        const refundCreditNote = await this.refundCreditNoteModel()
            .query()
            .findById(refundCreditId)
            .withGraphFetched('fromAccount')
            .withGraphFetched('creditNote')
            .throwIfNotFound();
        return this.transformer.transform(refundCreditNote, new RefundCreditNoteTransformer_1.RefundCreditNoteTransformer());
    }
};
exports.GetRefundCreditNoteTransaction = GetRefundCreditNoteTransaction;
exports.GetRefundCreditNoteTransaction = GetRefundCreditNoteTransaction = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(RefundCreditNote_1.RefundCreditNote.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRefundCreditNoteTransaction);
//# sourceMappingURL=GetRefundCreditNoteTransaction.service.js.map