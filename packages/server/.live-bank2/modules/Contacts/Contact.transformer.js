"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactTransfromer = void 0;
const lodash_1 = require("lodash");
const Transformer_1 = require("../Transformer/Transformer");
class ContactTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.formattedBalance = (contact) => {
            return this.formatNumber(contact.balance, {
                currencyCode: contact.currencyCode,
            });
        };
        this.formattedOpeningBalance = (contact) => {
            return !(0, lodash_1.isNull)(contact.openingBalance)
                ? this.formatNumber(contact.openingBalance, {
                    currencyCode: contact.currencyCode,
                })
                : '';
        };
        this.formattedOpeningBalanceAt = (contact) => {
            return !(0, lodash_1.isNull)(contact.openingBalanceAt)
                ? this.formatDate(contact.openingBalanceAt)
                : '';
        };
    }
}
exports.ContactTransfromer = ContactTransfromer;
//# sourceMappingURL=Contact.transformer.js.map