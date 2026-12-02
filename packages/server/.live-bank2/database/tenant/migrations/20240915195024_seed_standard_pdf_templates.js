exports.up = function (knex) {
    return knex('pdf_templates').insert([
        {
            resource: 'SaleInvoice',
            templateName: 'Standard Template',
            predefined: true,
            default: true,
        },
        {
            resource: 'SaleEstimate',
            templateName: 'Standard Template',
            predefined: true,
            default: true,
        },
        {
            resource: 'SaleReceipt',
            templateName: 'Standard Template',
            predefined: true,
            default: true,
        },
        {
            resource: 'CreditNote',
            templateName: 'Standard Template',
            predefined: true,
            default: true,
        },
        {
            resource: 'PaymentReceive',
            templateName: 'Standard Template',
            predefined: true,
            default: true,
        },
    ]);
};
exports.down = function (_knex) { };
//# sourceMappingURL=20240915195024_seed_standard_pdf_templates.js.map