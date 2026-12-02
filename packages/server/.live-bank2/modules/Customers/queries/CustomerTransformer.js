"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerTransfromer = void 0;
const Contact_transformer_1 = require("../../Contacts/Contact.transformer");
class CustomerTransfromer extends Contact_transformer_1.ContactTransfromer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedBalance',
                'formattedOpeningBalance',
                'formattedOpeningBalanceAt',
                'customerType',
                'formattedCustomerType',
            ];
        };
        this.customerType = (customer) => {
            return customer.contactType;
        };
        this.formattedCustomerType = (customer) => {
            const keywords = {
                individual: 'customer.type.individual',
                business: 'customer.type.business',
            };
            return this.context.i18n.t(keywords[customer.contactType] || '');
        };
    }
}
exports.CustomerTransfromer = CustomerTransfromer;
//# sourceMappingURL=CustomerTransformer.js.map