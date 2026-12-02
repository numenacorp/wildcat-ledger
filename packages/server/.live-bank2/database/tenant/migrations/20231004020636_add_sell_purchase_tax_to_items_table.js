exports.up = (knex) => {
    return knex.schema.table('items', (table) => {
        table
            .integer('sell_tax_rate_id')
            .unsigned()
            .references('id')
            .inTable('tax_rates');
        table
            .integer('purchase_tax_rate_id')
            .unsigned()
            .references('id')
            .inTable('tax_rates');
    });
};
exports.down = (knex) => {
    return knex.schema.dropTableIfExists('tax_rates');
};
//# sourceMappingURL=20231004020636_add_sell_purchase_tax_to_items_table.js.map