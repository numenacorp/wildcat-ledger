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
exports.GetCreditNoteService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const constants_1 = require("../constants");
const CreditNoteTransformer_1 = require("./CreditNoteTransformer");
const common_1 = require("@nestjs/common");
const CreditNote_1 = require("../models/CreditNote");
const ServiceError_1 = require("../../Items/ServiceError");
let GetCreditNoteService = class GetCreditNoteService {
    constructor(transformer, creditNoteModel) {
        this.transformer = transformer;
        this.creditNoteModel = creditNoteModel;
    }
    async getCreditNote(creditNoteId) {
        const creditNote = await this.creditNoteModel()
            .query()
            .findById(creditNoteId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .withGraphFetched('branch')
            .withGraphFetched('attachments');
        if (!creditNote) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_NOT_FOUND);
        }
        return this.transformer.transform(creditNote, new CreditNoteTransformer_1.CreditNoteTransformer());
    }
};
exports.GetCreditNoteService = GetCreditNoteService;
exports.GetCreditNoteService = GetCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetCreditNoteService);
//# sourceMappingURL=GetCreditNote.service.js.map