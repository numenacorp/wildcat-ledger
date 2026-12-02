exports.up = async function (knex) {
    await knex.schema.alterTable('ext_opening_balances', (table) => {
        table.integer('against_account_id').unsigned().nullable();
    });
};
exports.down = async function (knex) {
    await knex.schema.alterTable('ext_opening_balances', (table) => {
        table.dropColumn('against_account_id');
    });
};
//# sourceMappingURL=20261112110000_ledger_ext_add_funding_account.js.map