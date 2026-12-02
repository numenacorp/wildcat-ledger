exports.up = function (knex) {
    return knex.schema.createTable('transactions_payment_methods', (table) => {
        table.increments('id');
        table.integer('reference_id').unsigned();
        table.string('reference_type');
        table
            .integer('payment_integration_id')
            .unsigned()
            .index()
            .references('id')
            .inTable('payment_integrations');
        table.boolean('enable').defaultTo(false);
        table.json('options').nullable();
    });
};
exports.down = function (knex) {
    return knex.schema.dropTableIfExists('transactions_payment_methods');
};
//# sourceMappingURL=20240915163722_creat_transaction_payment_service_table.js.map