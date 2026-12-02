"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNotesApplyInvoiceModule = void 0;
const common_1 = require("@nestjs/common");
const DeleteCustomerLinkedCreditNote_service_1 = require("./commands/DeleteCustomerLinkedCreditNote.service");
const DeleteCreditNoteApplyToInvoices_service_1 = require("./commands/DeleteCreditNoteApplyToInvoices.service");
const CreditNoteApplyToInvoices_service_1 = require("./commands/CreditNoteApplyToInvoices.service");
const CreditNoteApplySyncInvoices_service_1 = require("./commands/CreditNoteApplySyncInvoices.service");
const CreditNoteApplySyncCredit_service_1 = require("./commands/CreditNoteApplySyncCredit.service");
const PaymentsReceived_module_1 = require("../PaymentReceived/PaymentsReceived.module");
const CreditNotes_module_1 = require("../CreditNotes/CreditNotes.module");
const GetCreditNoteAssociatedAppliedInvoices_service_1 = require("./queries/GetCreditNoteAssociatedAppliedInvoices.service");
const GetCreditNoteAssociatedInvoicesToApply_service_1 = require("./queries/GetCreditNoteAssociatedInvoicesToApply.service");
const CreditNotesApplyInvoice_controller_1 = require("./CreditNotesApplyInvoice.controller");
const CreditNoteApplySyncCreditSubscriber_1 = require("./subscribers/CreditNoteApplySyncCreditSubscriber");
const CreditNoteApplySyncInvoicesSubscriber_1 = require("./subscribers/CreditNoteApplySyncInvoicesSubscriber");
let CreditNotesApplyInvoiceModule = class CreditNotesApplyInvoiceModule {
};
exports.CreditNotesApplyInvoiceModule = CreditNotesApplyInvoiceModule;
exports.CreditNotesApplyInvoiceModule = CreditNotesApplyInvoiceModule = __decorate([
    (0, common_1.Module)({
        providers: [
            DeleteCustomerLinkedCreditNote_service_1.DeleteCustomerLinkedCreditNoteService,
            DeleteCreditNoteApplyToInvoices_service_1.DeleteCreditNoteApplyToInvoices,
            CreditNoteApplyToInvoices_service_1.CreditNoteApplyToInvoices,
            CreditNoteApplySyncInvoices_service_1.CreditNoteApplySyncInvoicesCreditedAmount,
            CreditNoteApplySyncCredit_service_1.CreditNoteApplySyncCredit,
            GetCreditNoteAssociatedAppliedInvoices_service_1.GetCreditNoteAssociatedAppliedInvoices,
            GetCreditNoteAssociatedInvoicesToApply_service_1.GetCreditNoteAssociatedInvoicesToApply,
            CreditNoteApplySyncCreditSubscriber_1.CreditNoteApplySyncCreditSubscriber,
            CreditNoteApplySyncInvoicesSubscriber_1.CreditNoteApplySyncInvoicesCreditedAmountSubscriber,
        ],
        exports: [DeleteCustomerLinkedCreditNote_service_1.DeleteCustomerLinkedCreditNoteService],
        imports: [PaymentsReceived_module_1.PaymentsReceivedModule, (0, common_1.forwardRef)(() => CreditNotes_module_1.CreditNotesModule)],
        controllers: [CreditNotesApplyInvoice_controller_1.CreditNotesApplyInvoiceController],
    })
], CreditNotesApplyInvoiceModule);
//# sourceMappingURL=CreditNotesApplyInvoice.module.js.map