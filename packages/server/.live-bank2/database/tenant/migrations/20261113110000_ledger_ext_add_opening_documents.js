exports.up = async function (knex) {
    await knex.schema.alterTable('ext_trade_documents', (table) => {
        table.boolean('opening').notNullable().defaultTo(false);
    });
};
exports.down = async function (knex) {
    await knex.schema.alterTable('ext_trade_documents', (table) => {
        table.dropColumn('opening');
    });
};
//# sourceMappingURL=20261113110000_ledger_ext_add_opening_documents.js.map