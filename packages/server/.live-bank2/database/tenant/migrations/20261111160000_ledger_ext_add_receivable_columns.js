exports.up = async function (knex) {
    await knex.schema.alterTable('ext_trade_documents', (table) => {
        table.string('number', 255).nullable();
    });
    await knex.schema.alterTable('ext_payments', (table) => {
        table.integer('party_id').unsigned().nullable();
        table.integer('redemption_account_id').unsigned().nullable();
    });
};
exports.down = async function (knex) {
    await knex.schema.alterTable('ext_payments', (table) => {
        table.dropColumns('party_id', 'redemption_account_id');
    });
    await knex.schema.alterTable('ext_trade_documents', (table) => {
        table.dropColumn('number');
    });
};
//# sourceMappingURL=20261111160000_ledger_ext_add_receivable_columns.js.map