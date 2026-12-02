exports.up = function (knex) {
    return knex.schema
        .alterTable('bills', function (table) {
        table.decimal('tax_amount_withheld', 13, 2).alter();
    })
        .alterTable('sales_invoices', function (table) {
        table.decimal('tax_amount_withheld', 13, 2).alter();
    });
};
exports.down = function (knex) {
    return knex.schema
        .alterTable('bills', function (table) {
        table.decimal('tax_amount_withheld', 8, 2).alter();
    })
        .alterTable('sales_invoices', function (table) {
        table.decimal('tax_amount_withheld', 8, 2).alter();
    });
};
//# sourceMappingURL=20240801130829_change_tax_amount_withheld_column_precision_in_bills_and_sales_invoices_tables.js.map