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
exports.GetCreditNoteMailStateService = void 0;
const common_1 = require("@nestjs/common");
const CreditNote_1 = require("../models/CreditNote");
const SendCreditNoteMail_1 = require("../commands/SendCreditNoteMail");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetCreditNoteMailState_transformer_1 = require("./GetCreditNoteMailState.transformer");
let GetCreditNoteMailStateService = class GetCreditNoteMailStateService {
    constructor(creditNoteMail, transformer, creditNoteModel) {
        this.creditNoteMail = creditNoteMail;
        this.transformer = transformer;
        this.creditNoteModel = creditNoteModel;
    }
    async getCreditNoteMailState(creditNoteId) {
        const creditNote = await this.creditNoteModel()
            .query()
            .findById(creditNoteId)
            .withGraphFetched('customer')
            .withGraphFetched('entries.item')
            .withGraphFetched('pdfTemplate')
            .throwIfNotFound();
        const mailOptions = await this.creditNoteMail.getMailOptions(creditNoteId);
        const transformed = await this.transformer.transform(creditNote, new GetCreditNoteMailState_transformer_1.GetCreditNoteMailStateTransformer(), {
            mailOptions,
        });
        return transformed;
    }
};
exports.GetCreditNoteMailStateService = GetCreditNoteMailStateService;
exports.GetCreditNoteMailStateService = GetCreditNoteMailStateService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [SendCreditNoteMail_1.SendCreditNoteMail,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetCreditNoteMailStateService);
//# sourceMappingURL=GetCreditNoteMailState.service.js.map