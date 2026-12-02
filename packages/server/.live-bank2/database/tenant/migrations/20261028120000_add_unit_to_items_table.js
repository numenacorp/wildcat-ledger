exports.up = function (knex) {
    return knex.schema.alterTable('items', (table) => {
        table.string('unit', 20).notNullable().defaultTo('piece').after('code');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('items', (table) => {
        table.dropColumn('unit');
    });
};
//# sourceMappingURL=20261028120000_add_unit_to_items_table.js.map