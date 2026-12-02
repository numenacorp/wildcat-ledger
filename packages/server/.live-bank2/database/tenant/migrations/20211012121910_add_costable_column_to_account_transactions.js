exports.up = (knex) => {
    return knex.schema.table('accounts_transactions', (table) => {
        table.boolean('costable');
    });
};
exports.down = (knex) => {
    return knex.schema.table('accounts_transactions', (table) => {
        table.dropColumn('costable');
    });
};
//# sourceMappingURL=20211012121910_add_costable_column_to_account_transactions.js.map