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
exports.DeleteCustomerLinkedCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const constants_1 = require("../../CreditNotes/constants");
const ServiceError_1 = require("../../Items/ServiceError");
let DeleteCustomerLinkedCreditNoteService = class DeleteCustomerLinkedCreditNoteService {
    constructor(creditNoteModel) {
        this.creditNoteModel = creditNoteModel;
    }
    async validateCustomerHasNoCreditTransaction(customerId) {
        const associatedCredits = await this.creditNoteModel()
            .query()
            .where('customerId', customerId);
        if (associatedCredits.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_HAS_LINKED_CREDIT_NOTES);
        }
    }
};
exports.DeleteCustomerLinkedCreditNoteService = DeleteCustomerLinkedCreditNoteService;
exports.DeleteCustomerLinkedCreditNoteService = DeleteCustomerLinkedCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [Function])
], DeleteCustomerLinkedCreditNoteService);
//# sourceMappingURL=DeleteCustomerLinkedCreditNote.service.js.map