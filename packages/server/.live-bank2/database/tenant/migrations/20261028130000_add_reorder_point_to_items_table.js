exports.up = function (knex) {
    return knex.schema.alterTable('items', (table) => {
        table.decimal('reorder_point', 13, 3).nullable().after('quantity_on_hand');
        table.boolean('reorder_point_notified').notNullable().defaultTo(false);
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('items', (table) => {
        table.dropColumn('reorder_point_notified');
        table.dropColumn('reorder_point');
    });
};
//# sourceMappingURL=20261028130000_add_reorder_point_to_items_table.js.map