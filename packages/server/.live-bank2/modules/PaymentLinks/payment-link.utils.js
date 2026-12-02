"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERROR_PAYMENT_LINK_EXPIRED = exports.ERROR_PAYMENT_LINK_NOT_SHARED = void 0;
exports.assertPaymentLinkAccessible = assertPaymentLinkAccessible;
const moment = require("moment");
const ServiceError_1 = require("../Items/ServiceError");
exports.ERROR_PAYMENT_LINK_NOT_SHARED = 'PAYMENT_LINK_NOT_SHARED';
exports.ERROR_PAYMENT_LINK_EXPIRED = 'PAYMENT_LINK_EXPIRED';
function assertPaymentLinkAccessible(paymentLink, linkOrganizationId, callerOrganizationId) {
    if (paymentLink.expiryAt && moment(paymentLink.expiryAt).isBefore(moment())) {
        throw new ServiceError_1.ServiceError(exports.ERROR_PAYMENT_LINK_EXPIRED);
    }
    if (paymentLink.publicity === 'public') {
        return;
    }
    if (callerOrganizationId && callerOrganizationId === linkOrganizationId) {
        return;
    }
    throw new ServiceError_1.ServiceError(exports.ERROR_PAYMENT_LINK_NOT_SHARED);
}
//# sourceMappingURL=payment-link.utils.js.map