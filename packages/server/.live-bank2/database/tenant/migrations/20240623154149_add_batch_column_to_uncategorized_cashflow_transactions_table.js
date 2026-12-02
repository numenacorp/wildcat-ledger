exports.up = function (knex) {
    return knex.schema.table('uncategorized_cashflow_transactions', (table) => {
        table.string('batch');
    });
};
exports.down = function (knex) {
    return knex.schema.table('uncategorized_cashflow_transactions', (table) => {
        table.dropColumn('batch');
    });
};
//# sourceMappingURL=20240623154149_add_batch_column_to_uncategorized_cashflow_transactions_table.js.map