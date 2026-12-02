exports.up = function (knex) {
    return knex.schema.createTable('document_links', (table) => {
        table.increments('id').primary();
        table.string('model_ref').notNullable();
        table.string('model_id').notNullable();
        table.integer('document_id').unsigned();
        table.datetime('expires_at').nullable();
        table.timestamps();
    });
};
exports.down = function (knex) {
    return knex.schema.dropTableIfExists('document_links');
};
//# sourceMappingURL=20240604154005_create_documents_links_table.js.map