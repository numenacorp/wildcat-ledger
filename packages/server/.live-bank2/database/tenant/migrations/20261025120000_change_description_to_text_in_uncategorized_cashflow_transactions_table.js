exports.up = function (knex) {
    return knex.schema.table('uncategorized_cashflow_transactions', (table) => {
        table.text('description').alter();
    });
};
exports.down = async function (knex) {
    await knex('uncategorized_cashflow_transactions')
        .whereRaw('CHAR_LENGTH(description) > 255')
        .update({ description: knex.raw('LEFT(description, 255)') });
    return knex.schema.table('uncategorized_cashflow_transactions', (table) => {
        table.string('description').alter();
    });
};
//# sourceMappingURL=20261025120000_change_description_to_text_in_uncategorized_cashflow_transactions_table.js.map