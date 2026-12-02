"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorTransfromer = void 0;
const Contact_transformer_1 = require("../../Contacts/Contact.transformer");
class VendorTransfromer extends Contact_transformer_1.ContactTransfromer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedBalance',
                'formattedOpeningBalance',
                'formattedOpeningBalanceAt',
            ];
        };
    }
}
exports.VendorTransfromer = VendorTransfromer;
//# sourceMappingURL=VendorTransformer.js.map