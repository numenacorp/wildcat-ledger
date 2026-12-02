"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultPaymentReceivedPdfTemplateAttributes = exports.PaymentsReceiveSampleData = exports.PaymentReceivedDefaultViews = exports.ERRORS = exports.DEFAULT_PAYMENT_MAIL_CONTENT = exports.DEFAULT_PAYMENT_MAIL_SUBJECT = exports.SEND_PAYMENT_RECEIVED_MAIL_JOB = exports.SEND_PAYMENT_RECEIVED_MAIL_QUEUE = void 0;
exports.SEND_PAYMENT_RECEIVED_MAIL_QUEUE = 'SEND_PAYMENT_RECEIVED_MAIL_QUEUE';
exports.SEND_PAYMENT_RECEIVED_MAIL_JOB = 'SEND_PAYMENT_RECEIVED_MAIL_JOB';
exports.DEFAULT_PAYMENT_MAIL_SUBJECT = 'Payment Received for {Customer Name} from {Company Name}';
exports.DEFAULT_PAYMENT_MAIL_CONTENT = `Dear {Customer Name}

Thank you for your payment. It was a pleasure doing business with you. We look forward to work together again!

Payment Transaction: {Payment Number}
Payment Date : {Payment Date}
Amount : {Payment Amount}

Regards,
{Company Name}`;
exports.ERRORS = {
    PAYMENT_RECEIVE_NO_EXISTS: 'PAYMENT_RECEIVE_NO_EXISTS',
    PAYMENT_RECEIVE_NOT_EXISTS: 'PAYMENT_RECEIVE_NOT_EXISTS',
    DEPOSIT_ACCOUNT_NOT_FOUND: 'DEPOSIT_ACCOUNT_NOT_FOUND',
    DEPOSIT_ACCOUNT_INVALID_TYPE: 'DEPOSIT_ACCOUNT_INVALID_TYPE',
    INVALID_PAYMENT_AMOUNT: 'INVALID_PAYMENT_AMOUNT',
    INVOICES_IDS_NOT_FOUND: 'INVOICES_IDS_NOT_FOUND',
    ENTRIES_IDS_NOT_EXISTS: 'ENTRIES_IDS_NOT_EXISTS',
    INVOICES_NOT_DELIVERED_YET: 'INVOICES_NOT_DELIVERED_YET',
    PAYMENT_RECEIVE_NO_IS_REQUIRED: 'PAYMENT_RECEIVE_NO_IS_REQUIRED',
    PAYMENT_RECEIVE_NO_REQUIRED: 'PAYMENT_RECEIVE_NO_REQUIRED',
    PAYMENT_CUSTOMER_SHOULD_NOT_UPDATE: 'PAYMENT_CUSTOMER_SHOULD_NOT_UPDATE',
    CUSTOMER_HAS_PAYMENT_RECEIVES: 'CUSTOMER_HAS_PAYMENT_RECEIVES',
    PAYMENT_ACCOUNT_CURRENCY_INVALID: 'PAYMENT_ACCOUNT_CURRENCY_INVALID',
    NO_INVOICE_CUSTOMER_EMAIL_ADDR: 'NO_INVOICE_CUSTOMER_EMAIL_ADDR',
};
exports.PaymentReceivedDefaultViews = [];
exports.PaymentsReceiveSampleData = [
    {
        Customer: 'Randall Kohler',
        'Payment Date': '2024-10-10',
        'Payment Receive No.': 'PAY-0001',
        'Reference No.': 'REF-0001',
        'Deposit Account': 'Petty Cash',
        'Exchange Rate': '',
        Statement: 'Totam optio quisquam qui.',
        Invoice: 'INV-00001',
        'Payment Amount': 850,
    },
];
exports.defaultPaymentReceivedPdfTemplateAttributes = {
    primaryColor: '#000',
    secondaryColor: '#000',
    showCompanyLogo: true,
    companyLogoUri: '',
    companyName: 'Bigcapital Technology, Inc.',
    showCustomerAddress: true,
    customerAddress: '',
    showCompanyAddress: true,
    companyAddress: '',
    billedToLabel: 'Billed To',
    total: '$1000.00',
    totalLabel: 'Total',
    showTotal: true,
    subtotal: '1000/00',
    subtotalLabel: 'Subtotal',
    showSubtotal: true,
    lines: [
        {
            invoiceNumber: 'INV-00001',
            invoiceAmount: '$1000.00',
            paidAmount: '$1000.00',
        },
    ],
    showPaymentReceivedNumber: true,
    paymentReceivedNumberLabel: 'Payment Number',
    paymentReceivedNumebr: '346D3D40-0001',
    paymentReceivedDate: 'September 3, 2024',
    showPaymentReceivedDate: true,
    paymentReceivedDateLabel: 'Payment Date',
};
//# sourceMappingURL=constants.js.map