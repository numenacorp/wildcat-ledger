exports.up = function (knex) {
    return knex.schema.table('settings', (table) => {
        table.text('value').alter();
    });
};
exports.down = (knex) => {
    return knex.schema.table('settings', (table) => {
        table.string('value').alter();
    });
};
//# sourceMappingURL=20240704064858_change_settings_value_to_text.js.map