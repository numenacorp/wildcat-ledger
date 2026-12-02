"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformCreditNoteToMailDataArgs = exports.transformCreditNoteToPdfTemplate = void 0;
const address_text_format_1 = require("../../utils/address-text-format");
const transformCreditNoteToPdfTemplate = (creditNote) => {
    return {
        creditNoteDate: creditNote.formattedCreditNoteDate,
        creditNoteNumebr: creditNote.creditNoteNumber,
        total: creditNote.formattedAmount,
        subtotal: creditNote.formattedSubtotal,
        lines: creditNote.entries?.map((entry) => ({
            item: entry.item.name,
            description: entry.description,
            rate: entry.rateFormatted,
            quantity: entry.quantityFormatted,
            total: entry.totalFormatted,
        })),
        customerNote: creditNote.note,
        termsConditions: creditNote.termsConditions,
        customerAddress: (0, address_text_format_1.contactAddressTextFormat)(creditNote.customer),
    };
};
exports.transformCreditNoteToPdfTemplate = transformCreditNoteToPdfTemplate;
const transformCreditNoteToMailDataArgs = (creditNote) => {
    return {
        'Customer Name': creditNote.customer?.displayName,
        'Credit Note Number': creditNote.creditNoteNumber,
        'Credit Note Date': creditNote.formattedCreditNoteDate,
        'Credit Note Amount': creditNote.formattedAmount,
    };
};
exports.transformCreditNoteToMailDataArgs = transformCreditNoteToMailDataArgs;
//# sourceMappingURL=utils.js.map