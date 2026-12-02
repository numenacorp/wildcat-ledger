exports.up = async function (knex) {
    await knex.schema.createTable('ext_lock_exceptions', (table) => {
        table.increments('id');
        table.string('from_date', 10).notNullable();
        table.string('to_date', 10).notNullable();
        table.text('reason').notNullable();
        table.string('actor', 255).notNullable();
        table.string('expires_at', 24).notNullable();
        table.string('revoked_at', 24).nullable();
        table.string('revoked_by', 255).nullable();
        table.string('created_at', 24).notNullable();
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_lock_exceptions');
};
//# sourceMappingURL=20261112140000_ledger_ext_create_lock_exceptions_table.js.map