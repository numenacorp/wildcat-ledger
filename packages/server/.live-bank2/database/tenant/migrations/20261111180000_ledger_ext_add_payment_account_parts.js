exports.up = async function (knex) {
    await knex.schema.alterTable('ext_payment_allocations', (table) => {
        table.integer('document_id').unsigned().nullable().alter();
        table.integer('account_id').unsigned().nullable();
        table.text('memo').nullable();
    });
};
exports.down = async function (knex) {
    await knex('ext_payment_allocations').whereNull('document_id').delete();
    await knex.schema.alterTable('ext_payment_allocations', (table) => {
        table.dropColumns('account_id', 'memo');
        table.integer('document_id').unsigned().notNullable().alter();
    });
};
//# sourceMappingURL=20261111180000_ledger_ext_add_payment_account_parts.js.map