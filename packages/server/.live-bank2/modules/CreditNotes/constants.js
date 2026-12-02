"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultCreditNoteBrandingAttributes = exports.CreditNoteDefaultViews = exports.DEFAULT_VIEW_COLUMNS = exports.DEFAULT_CREDIT_NOTE_MAIL_CONTENT = exports.DEFAULT_CREDIT_NOTE_MAIL_SUBJECT = exports.ERRORS = void 0;
exports.ERRORS = {
    CREDIT_NOTE_NOT_FOUND: 'CREDIT_NOTE_NOT_FOUND',
    REFUND_CREDIT_NOTE_NOT_FOUND: 'REFUND_CREDIT_NOTE_NOT_FOUND',
    CREDIT_NOTE_ALREADY_OPENED: 'CREDIT_NOTE_ALREADY_OPENED',
    ACCOUNT_INVALID_TYPE: 'ACCOUNT_INVALID_TYPE',
    CREDIT_NOTE_HAS_NO_REMAINING_AMOUNT: 'CREDIT_NOTE_HAS_NO_REMAINING_AMOUNT',
    CREDIT_NOTE_AMOUNT_SMALLER_THAN_USED: 'CREDIT_NOTE_AMOUNT_SMALLER_THAN_USED',
    INVOICES_HAS_NO_REMAINING_AMOUNT: 'INVOICES_HAS_NO_REMAINING_AMOUNT',
    CREDIT_NOTE_APPLY_TO_INVOICES_NOT_FOUND: 'CREDIT_NOTE_APPLY_TO_INVOICES_NOT_FOUND',
    CREDIT_NOTE_HAS_REFUNDS_TRANSACTIONS: 'CREDIT_NOTE_HAS_REFUNDS_TRANSACTIONS',
    CREDIT_NOTE_HAS_APPLIED_INVOICES: 'CREDIT_NOTE_HAS_APPLIED_INVOICES',
    CUSTOMER_HAS_LINKED_CREDIT_NOTES: 'CUSTOMER_HAS_LINKED_CREDIT_NOTES',
};
exports.DEFAULT_CREDIT_NOTE_MAIL_SUBJECT = 'Credit note {Credit Note Number} from {Company Name}';
exports.DEFAULT_CREDIT_NOTE_MAIL_CONTENT = `Hi {Customer Name},

Please find your credit note # {Credit Note Number} for {Credit Note Amount} attached to this email.

The credit has been applied to your account and can be used toward your future invoices.

If you have any questions, please let us know.

Thanks,
{Company Name}`;
exports.DEFAULT_VIEW_COLUMNS = [];
exports.CreditNoteDefaultViews = [
    {
        name: 'credit_note.view.draft',
        slug: 'draft',
        rolesLogicExpression: '1',
        roles: [
            { index: 1, fieldKey: 'status', comparator: 'equals', value: 'draft' },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'credit_note.view.published',
        slug: 'published',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'published',
            },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'credit_note.view.open',
        slug: 'open',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'open',
            },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'credit_note.view.closed',
        slug: 'closed',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'closed',
            },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
];
exports.defaultCreditNoteBrandingAttributes = {
    primaryColor: '',
    secondaryColor: '',
    showCompanyLogo: true,
    companyLogoKey: '',
    companyLogoUri: '',
    companyName: 'Bigcapital Technology, Inc.',
    showCustomerAddress: true,
    customerAddress: '',
    showCompanyAddress: true,
    companyAddress: '',
    billedToLabel: 'Billed To',
    lineItemLabel: 'Item',
    lineQuantityLabel: 'Qty',
    lineRateLabel: 'Rate',
    lineTotalLabel: 'Total',
    total: '$1000.00',
    totalLabel: 'Total',
    showTotal: true,
    subtotal: '1000/00',
    subtotalLabel: 'Subtotal',
    showSubtotal: true,
    showCustomerNote: true,
    customerNote: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    customerNoteLabel: 'Customer Note',
    showTermsConditions: true,
    termsConditions: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    termsConditionsLabel: 'Terms & Conditions',
    lines: [
        {
            item: 'Simply dummy text',
            description: 'Simply dummy text of the printing and typesetting',
            rate: '1',
            quantity: '1000',
            total: '$1000.00',
        },
    ],
    showCreditNoteNumber: true,
    creditNoteNumberLabel: 'Credit Note Number',
    creditNoteNumebr: '346D3D40-0001',
    creditNoteDate: 'September 3, 2024',
    showCreditNoteDate: true,
    creditNoteDateLabel: 'Credit Note Date',
};
//# sourceMappingURL=constants.js.map