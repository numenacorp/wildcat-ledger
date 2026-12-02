exports.up = (knex) => {
    return knex.schema.table('accounts', (table) => {
        table.date('seeded_at').after('currency_code').nullable();
    });
};
exports.down = (_knex) => { };
//# sourceMappingURL=20220329121920_add_seed_at_column_to_accounts.js.map