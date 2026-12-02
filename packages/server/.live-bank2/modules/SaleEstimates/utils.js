"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformEstimateToMailDataArgs = exports.transformEstimateToPdfTemplate = void 0;
const address_text_format_1 = require("../../utils/address-text-format");
const transformEstimateToPdfTemplate = (estimate) => {
    return {
        expirationDate: estimate.formattedExpirationDate,
        estimateNumebr: estimate.estimateNumber,
        estimateDate: estimate.formattedEstimateDate,
        lines: estimate.entries.map((entry) => ({
            item: entry.item.name,
            description: entry.description,
            rate: entry.rateFormatted,
            quantity: entry.quantityFormatted,
            total: entry.totalFormatted,
        })),
        total: estimate.formattedSubtotal,
        subtotal: estimate.formattedSubtotal,
        customerNote: estimate.note,
        termsConditions: estimate.termsConditions,
        customerAddress: (0, address_text_format_1.contactAddressTextFormat)(estimate.customer),
    };
};
exports.transformEstimateToPdfTemplate = transformEstimateToPdfTemplate;
const transformEstimateToMailDataArgs = (estimate) => {
    return {
        'Customer Name': estimate.customer.displayName,
        'Estimate Number': estimate.estimateNumber,
        'Estimate Date': estimate.formattedEstimateDate,
        'Estimate Amount': estimate.formattedAmount,
        'Estimate Expiration Date': estimate.formattedExpirationDate,
    };
};
exports.transformEstimateToMailDataArgs = transformEstimateToMailDataArgs;
//# sourceMappingURL=utils.js.map