exports.up = function (knex) {
    return knex.schema.createTable('storage', (table) => {
        table.increments('id').primary();
        table.string('key').notNullable();
        table.string('path').notNullable();
        table.string('extension').notNullable();
        table.integer('expire_in');
        table.timestamps();
    });
};
exports.down = function (knex) {
    return knex.schema.dropTableIfExists('storage');
};
//# sourceMappingURL=20231108170207_create_storage_table.js.map