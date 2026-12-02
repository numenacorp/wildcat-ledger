exports.up = function (knex) {
    return knex.schema.alterTable('items_entries', (table) => {
        table.decimal('rate', 15, 5).alter();
    });
};
exports.down = function (knex) {
    return knex.table('items_entries', (_table) => { });
};
//# sourceMappingURL=20231202124014_change_item_entries_rate_to_float.js.map