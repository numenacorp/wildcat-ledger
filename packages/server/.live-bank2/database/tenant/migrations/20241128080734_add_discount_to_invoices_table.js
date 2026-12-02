exports.up = function (knex) {
    return knex.schema.alterTable('sales_invoices', (table) => {
        table.decimal('discount', 10, 2).nullable().after('credited_amount');
        table.string('discount_type').nullable().after('discount');
        table.decimal('adjustment', 10, 2).nullable().after('discount_type');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('sale_invoices', (table) => {
        table.dropColumn('discount');
        table.dropColumn('discount_type');
        table.dropColumn('adjustment');
    });
};
//# sourceMappingURL=20241128080734_add_discount_to_invoices_table.js.map