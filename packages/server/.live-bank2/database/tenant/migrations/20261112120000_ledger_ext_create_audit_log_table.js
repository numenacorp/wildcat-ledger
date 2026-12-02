exports.up = async function (knex) {
    await knex.schema.createTable('ext_audit_log', (table) => {
        table.increments();
        table.string('action', 40).notNullable();
        table.string('subject', 60).notNullable();
        table.integer('subject_id').unsigned().nullable();
        table.string('number', 255).nullable();
        table.string('actor', 255).nullable();
        table.integer('user_id').unsigned().nullable();
        table.specificType('before', 'mediumtext').nullable();
        table.specificType('after', 'mediumtext').nullable();
        table.integer('audit_log_id').unsigned().nullable();
        table.string('created_at', 24).notNullable();
        table.index(['subject', 'subject_id'], 'ext_audit_log_subject_index');
        table.index(['created_at'], 'ext_audit_log_created_index');
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_audit_log');
};
//# sourceMappingURL=20261112120000_ledger_ext_create_audit_log_table.js.map