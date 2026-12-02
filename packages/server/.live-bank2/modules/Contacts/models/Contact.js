"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contact = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class Contact extends Model_1.BaseModel {
    static get tableName() {
        return 'contacts';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['contactNormal', 'closingBalance', 'formattedContactService'];
    }
    static getContactNormalByType(contactType) {
        const types = {
            vendor: 'credit',
            customer: 'debit',
        };
        return types[contactType];
    }
    static getFormattedContactService(contactService) {
        const types = {
            customer: 'Customer',
            vendor: 'Vendor',
        };
        return types[contactService];
    }
    get contactNormal() {
        return Contact.getContactNormalByType(this.contactService);
    }
    get formattedContactService() {
        return Contact.getFormattedContactService(this.contactService);
    }
    get closingBalance() {
        return this.balance;
    }
    static get modifiers() {
        return {
            filterContactIds(query, customerIds) {
                query.whereIn('id', customerIds);
            },
            customer(query) {
                query.where('contact_service', 'customer');
            },
            vendor(query) {
                query.where('contact_service', 'vendor');
            },
        };
    }
    static get relationMappings() {
        const { SaleEstimate } = require('../../SaleEstimates/models/SaleEstimate');
        const { SaleReceipt } = require('../../SaleReceipts/models/SaleReceipt');
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        const { PaymentReceived, } = require('../../PaymentReceived/models/PaymentReceived');
        const { Bill } = require('../../Bills/models/Bill');
        const { BillPayment } = require('../../BillPayments/models/BillPayment');
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        return {
            salesInvoices: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'contacts.id',
                    to: 'sales_invoices.customerId',
                },
            },
            salesEstimates: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleEstimate,
                join: {
                    from: 'contacts.id',
                    to: 'sales_estimates.customerId',
                },
            },
            salesReceipts: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleReceipt,
                join: {
                    from: 'contacts.id',
                    to: 'sales_receipts.customerId',
                },
            },
            paymentReceives: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: PaymentReceived,
                join: {
                    from: 'contacts.id',
                    to: 'payment_receives.customerId',
                },
            },
            bills: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Bill,
                join: {
                    from: 'contacts.id',
                    to: 'bills.vendorId',
                },
            },
            billPayments: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: BillPayment,
                join: {
                    from: 'contacts.id',
                    to: 'bills_payments.vendorId',
                },
            },
            accountsTransactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'contacts.id',
                    to: 'accounts_transactions.contactId',
                },
            },
        };
    }
}
exports.Contact = Contact;
//# sourceMappingURL=Contact.js.map