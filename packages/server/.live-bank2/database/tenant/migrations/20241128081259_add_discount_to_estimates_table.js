exports.up = function (knex) {
    return knex.schema.alterTable('sales_estimates', (table) => {
        table.decimal('discount', 10, 2).nullable().after('amount');
        table.string('discount_type').nullable().after('discount');
        table.decimal('adjustment', 10, 2).nullable().after('discount_type');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('sales_estimates', (table) => {
        table.dropColumn('discount');
        table.dropColumn('discount_type');
        table.dropColumn('adjustment');
    });
};
//# sourceMappingURL=20241128081259_add_discount_to_estimates_table.js.map