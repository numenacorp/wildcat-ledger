exports.up = function (knex) {
    return knex.schema.dropTableIfExists('storage');
};
exports.down = function (_knex) { };
//# sourceMappingURL=20240604153938_drop_storage_table.js.map