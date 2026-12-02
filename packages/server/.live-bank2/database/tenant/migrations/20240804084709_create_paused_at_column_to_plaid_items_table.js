exports.up = function (knex) {
    return knex.schema.table('plaid_items', (table) => {
        table.datetime('paused_at');
    });
};
exports.down = function (knex) {
    return knex.schema.table('plaid_items', (table) => {
        table.dropColumn('paused_at');
    });
};
//# sourceMappingURL=20240804084709_create_paused_at_column_to_plaid_items_table.js.map