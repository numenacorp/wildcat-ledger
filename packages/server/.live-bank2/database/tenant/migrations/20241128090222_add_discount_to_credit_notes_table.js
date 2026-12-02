exports.up = function (knex) {
    return knex.schema.alterTable('credit_notes', (table) => {
        table.decimal('discount', 10, 2).nullable().after('exchange_rate');
        table.string('discount_type').nullable().after('discount');
        table.decimal('adjustment', 10, 2).nullable().after('discount_type');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('credit_notes', (table) => {
        table.dropColumn('discount');
        table.dropColumn('discount_type');
        table.dropColumn('adjustment');
    });
};
//# sourceMappingURL=20241128090222_add_discount_to_credit_notes_table.js.map