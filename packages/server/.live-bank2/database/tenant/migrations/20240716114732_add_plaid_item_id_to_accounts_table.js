exports.up = function (knex) {
    return knex.schema.table('accounts', (table) => {
        table.string('plaid_item_id').nullable();
    });
};
exports.down = function (knex) {
    return knex.schema.table('accounts', (table) => {
        table.dropColumn('plaid_item_id');
    });
};
//# sourceMappingURL=20240716114732_add_plaid_item_id_to_accounts_table.js.map