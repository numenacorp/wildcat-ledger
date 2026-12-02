exports.up = function (knex) {
    return knex.schema.alterTable('bills', (table) => {
        table.decimal('discount', 10, 2).nullable().after('amount');
        table.string('discount_type').nullable().after('discount');
        table.decimal('adjustment', 10, 2).nullable().after('discount_type');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('bills', (table) => {
        table.dropColumn('discount');
        table.dropColumn('discount_type');
        table.dropColumn('adjustment');
    });
};
//# sourceMappingURL=20241128085243_add_discount_to_bills_table.js.map