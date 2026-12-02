exports.up = function (knex) {
    return knex.schema.table('cashflow_transactions', (table) => {
        table.string('plaid_transaction_id');
    });
};
exports.down = function (_knex) { };
//# sourceMappingURL=20240204180554_add_plaid_transaction_id_to_cashflow_transaction.js.map