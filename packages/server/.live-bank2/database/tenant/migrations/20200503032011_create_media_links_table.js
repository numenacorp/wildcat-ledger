exports.up = function (knex) {
    return knex.schema.createTable('media_links', (table) => {
        table.increments();
        table.string('model_name').index();
        table.integer('media_id').unsigned().references('id').inTable('media');
        table.integer('model_id').unsigned().index();
    });
};
exports.down = function (knex) {
    return knex.schema.dropTableIfExists('media_links');
};
//# sourceMappingURL=20200503032011_create_media_links_table.js.map