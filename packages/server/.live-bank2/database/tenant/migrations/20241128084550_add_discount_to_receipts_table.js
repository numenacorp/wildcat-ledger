exports.up = function (knex) {
    return knex.schema.alterTable('sales_receipts', (table) => {
        table.decimal('discount', 10, 2).nullable().after('amount');
        table.string('discount_type').nullable().after('discount');
        table.decimal('adjustment', 10, 2).nullable().after('discount_type');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('sales_receipts', (table) => {
        table.dropColumn('discount');
        table.dropColumn('discount_type');
        table.dropColumn('adjustment');
    });
};
//# sourceMappingURL=20241128084550_add_discount_to_receipts_table.js.map