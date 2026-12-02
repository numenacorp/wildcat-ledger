exports.up = function (knex) {
    return knex.schema.alterTable('items_entries', (table) => {
        table.string('discount_type').defaultTo('percentage').after('discount');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('items_entries', (table) => {
        table.dropColumn('discount_type');
    });
};
//# sourceMappingURL=20241211103019_add_discount_type_to_items_entries_table.js.map