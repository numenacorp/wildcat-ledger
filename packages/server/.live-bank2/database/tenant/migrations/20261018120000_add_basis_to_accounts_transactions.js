exports.up = function (knex) {
    return knex.schema.table('accounts_transactions', (table) => {
        table
            .enum('basis', ['cash', 'accrual'])
            .nullable()
            .defaultTo(null)
            .index()
            .after('note');
    });
};
exports.down = function (knex) {
    return knex.schema.table('accounts_transactions', (table) => {
        table.dropColumn('basis');
    });
};
//# sourceMappingURL=20261018120000_add_basis_to_accounts_transactions.js.map