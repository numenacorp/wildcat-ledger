exports.up = function (knex) {
    return knex.schema.table('users', (table) => {
        table.dropColumn('phone_number');
    });
};
exports.down = function (knex) {
    return knex.schema.table('users', (_table) => { });
};
//# sourceMappingURL=20230405232607_drop_phone_number_from_users.js.map