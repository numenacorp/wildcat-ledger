exports.up = function (knex) {
    return knex('accounts_transactions')
        .where('reference_type', 'InvoiceWriteOff')
        .whereNull('basis')
        .update({ basis: 'accrual' });
};
exports.down = function (_knex) {
    return Promise.resolve();
};
//# sourceMappingURL=20261022120000_backfill_invoice_writeoff_basis.js.map