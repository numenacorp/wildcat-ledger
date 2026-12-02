exports.up = function (knex) {
    return knex.schema.createTable('inventory_transaction_meta', (table) => {
        table.increments('id');
        table.string('transaction_number');
        table.text('description');
        table.integer('inventory_transaction_id').unsigned();
    });
};
exports.down = function (_knex) { };
//# sourceMappingURL=20200722164255_create_inventory_transaction_meta_table.js.map