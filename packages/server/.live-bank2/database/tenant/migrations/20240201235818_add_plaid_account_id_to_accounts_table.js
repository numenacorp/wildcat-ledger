exports.up = function (knex) {
    return knex.schema.table('accounts', (table) => {
        table.string('plaid_account_id');
        table.string('account_mask').nullable();
        table.decimal('bank_balance', 15, 5);
    });
};
exports.down = function (_knex) { };
//# sourceMappingURL=20240201235818_add_plaid_account_id_to_accounts_table.js.map