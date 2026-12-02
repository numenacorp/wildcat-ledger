exports.up = async function (knex) {
    await knex.schema.createTable('ext_account_tree', (table) => {
        table.integer('account_id').unsigned().notNullable().primary();
        table.integer('parent_account_id').unsigned().nullable();
        table.string('name', 255).notNullable();
        table.specificType('code', 'varchar(60) binary').nullable();
        table.dateTime('created_at').nullable();
        table.dateTime('updated_at').nullable();
        table.index(['code'], 'ext_account_tree_code_index');
        table.index(['parent_account_id'], 'ext_account_tree_parent_index');
    });
    await knex.schema.createTable('ext_posted_accounts', (table) => {
        table.integer('account_id').unsigned().notNullable().primary();
    });
};
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('ext_posted_accounts');
    await knex.schema.dropTableIfExists('ext_account_tree');
};
//# sourceMappingURL=20261111130000_ledger_ext_create_account_tree_table.js.map