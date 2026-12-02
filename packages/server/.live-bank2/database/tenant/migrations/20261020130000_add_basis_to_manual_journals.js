exports.up = function (knex) {
    return knex.schema.table('manual_journals', (table) => {
        table
            .enum('basis', ['cash', 'accrual'])
            .nullable()
            .defaultTo(null)
            .index()
            .after('journal_type');
    });
};
exports.down = function (knex) {
    return knex.schema.table('manual_journals', (table) => {
        table.dropColumn('basis');
    });
};
//# sourceMappingURL=20261020130000_add_basis_to_manual_journals.js.map