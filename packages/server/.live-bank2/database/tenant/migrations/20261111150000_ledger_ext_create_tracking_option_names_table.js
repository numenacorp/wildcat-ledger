exports.up = async function (knex) {
    await knex.schema.createTable('ext_tracking_option_names', (table) => {
        table.integer('option_id').unsigned().notNullable().primary();
        table.string('name', 255).notNullable();
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_tracking_option_names');
};
//# sourceMappingURL=20261111150000_ledger_ext_create_tracking_option_names_table.js.map