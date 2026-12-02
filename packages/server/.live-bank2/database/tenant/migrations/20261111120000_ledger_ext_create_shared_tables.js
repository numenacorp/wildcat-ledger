exports.up = async function (knex) {
    await knex.schema.createTable('ext_external_ids', (table) => {
        table.increments();
        table.string('kind', 40).notNullable();
        table.integer('record_id').unsigned().nullable();
        table.specificType('external_id', 'varchar(255) binary').notNullable();
        table.boolean('live').nullable().defaultTo(true);
        table.dateTime('created_at').nullable();
        table.dateTime('released_at').nullable();
        table.dateTime('deleted_at').nullable();
        table.unique(['kind', 'external_id', 'live'], 'ext_external_ids_live_unique');
        table.index(['kind', 'record_id'], 'ext_external_ids_record_index');
    });
    await knex.schema.createTable('ext_metadata', (table) => {
        table.increments();
        table.string('kind', 40).notNullable();
        table.integer('record_id').unsigned().notNullable();
        table.text('data', 'mediumtext').notNullable();
        table.unique(['kind', 'record_id'], 'ext_metadata_record_unique');
    });
    await knex.schema.createTable('ext_documents', (table) => {
        table.increments();
        table.string('kind', 40).notNullable();
        table.integer('record_id').unsigned().notNullable();
        table.string('transacted_at', 24).nullable();
        table.string('payment_method', 60).nullable();
        table.string('reference', 255).nullable();
        table.text('memo').nullable();
        table.string('created_by', 255).nullable();
        table.string('voided_at', 24).nullable();
        table.text('void_snapshot', 'mediumtext').nullable();
        table.dateTime('created_at').nullable();
        table.dateTime('updated_at').nullable();
        table.unique(['kind', 'record_id'], 'ext_documents_record_unique');
        table.index(['kind', 'transacted_at'], 'ext_documents_transacted_index');
        table.index(['kind', 'voided_at'], 'ext_documents_voided_index');
    });
    await knex.schema.createTable('ext_lines', (table) => {
        table.increments();
        table.string('kind', 40).notNullable();
        table.integer('record_id').unsigned().notNullable();
        table.integer('entry_id').unsigned().nullable();
        table.integer('index').unsigned().notNullable();
        table.specificType('external_id', 'varchar(255) binary').nullable();
        table.text('description').nullable();
        table.index(['kind', 'record_id'], 'ext_lines_record_index');
        table.index(['kind', 'entry_id'], 'ext_lines_entry_index');
    });
    await knex.schema.createTable('ext_sequences', (table) => {
        table.string('name', 60).notNullable().primary();
        table.bigInteger('value').unsigned().notNullable().defaultTo(0);
    });
    await knex.schema.createTable('ext_settings', (table) => {
        table.string('key', 100).notNullable().primary();
        table.text('value', 'mediumtext').notNullable();
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_settings');
    await knex.schema.dropTableIfExists('ext_sequences');
    await knex.schema.dropTableIfExists('ext_lines');
    await knex.schema.dropTableIfExists('ext_documents');
    await knex.schema.dropTableIfExists('ext_metadata');
    await knex.schema.dropTableIfExists('ext_external_ids');
};
//# sourceMappingURL=20261111120000_ledger_ext_create_shared_tables.js.map