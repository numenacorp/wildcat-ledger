exports.up = function (knex) {
    return knex.schema
        .table('items_entries', (table) => {
        table.decimal('quantity', 13, 3).alter();
    })
        .table('inventory_transactions', (table) => {
        table.decimal('quantity', 13, 3).alter();
    })
        .table('inventory_cost_lot_tracker', (table) => {
        table.decimal('quantity', 13, 3).alter();
    })
        .table('items', (table) => {
        table.decimal('quantityOnHand', 13, 3).alter();
    });
};
exports.down = function (knex) {
    return knex.schema
        .table('items_entries', (table) => {
        table.integer('quantity').alter();
    })
        .table('inventory_transactions', (table) => {
        table.integer('quantity').alter();
    })
        .table('inventory_cost_lot_tracker', (table) => {
        table.integer('quantity').alter();
    })
        .table('items', (table) => {
        table.integer('quantityOnHand').alter();
    });
};
//# sourceMappingURL=20241113113437_change_quantity_in_items_entries_to_decimal.js.map