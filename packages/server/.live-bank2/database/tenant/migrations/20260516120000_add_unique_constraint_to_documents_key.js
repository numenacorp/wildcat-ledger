exports.up = function (knex) {
    return knex.schema.alterTable('documents', (table) => {
        table.unique('key');
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('documents', (table) => {
        table.dropUnique('key');
    });
};
//# sourceMappingURL=20260516120000_add_unique_constraint_to_documents_key.js.map