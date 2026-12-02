exports.up = async function (knex) {
    await knex.schema.createTable('ext_credit_applications', (table) => {
        table.increments('id');
        table.string('source_kind', 64).notNullable();
        table.integer('source_id').unsigned().notNullable();
        table.integer('document_id').unsigned().notNullable();
        table.decimal('amount', 15, 3).notNullable();
        table.string('applied_on', 10).notNullable();
        table.text('lines', 'mediumtext').notNullable();
        table.text('source_lines', 'mediumtext').nullable();
        table.integer('version').unsigned().notNullable().defaultTo(1);
        table.string('deleted_at', 24).nullable();
        table.timestamps();
        table.index(['source_kind', 'source_id']);
        table.index(['document_id']);
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_credit_applications');
};
//# sourceMappingURL=20261113100000_ledger_ext_create_credit_applications_table.js.map