"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformReceiptToMailDataArgs = exports.transformReceiptToBrandingTemplateAttributes = void 0;
const address_text_format_1 = require("../../utils/address-text-format");
const transformReceiptToBrandingTemplateAttributes = (saleReceipt) => {
    return {
        total: saleReceipt.totalFormatted,
        subtotal: saleReceipt.subtotalFormatted,
        lines: saleReceipt.entries?.map((entry) => ({
            item: entry.item.name,
            description: entry.description,
            rate: entry.rateFormatted,
            quantity: entry.quantityFormatted,
            total: entry.totalFormatted,
        })),
        receiptNumebr: saleReceipt.receiptNumber,
        receiptDate: saleReceipt.formattedReceiptDate,
        adjustment: saleReceipt.adjustmentFormatted,
        discount: saleReceipt.discountAmountFormatted,
        discountLabel: saleReceipt.discountPercentageFormatted
            ? `Discount [${saleReceipt.discountPercentageFormatted}]`
            : 'Discount',
        customerAddress: (0, address_text_format_1.contactAddressTextFormat)(saleReceipt.customer),
    };
};
exports.transformReceiptToBrandingTemplateAttributes = transformReceiptToBrandingTemplateAttributes;
const transformReceiptToMailDataArgs = (saleReceipt) => {
    return {
        'Customer Name': saleReceipt.customer.displayName,
        'Receipt Number': saleReceipt.receiptNumber,
        'Receipt Date': saleReceipt.formattedReceiptDate,
        'Receipt Amount': saleReceipt.formattedAmount,
    };
};
exports.transformReceiptToMailDataArgs = transformReceiptToMailDataArgs;
//# sourceMappingURL=utils.js.map