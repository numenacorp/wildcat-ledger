exports.up = function (knex) {
    return knex.schema.alterTable('contacts', (table) => {
        table.string('code').nullable().unique();
    });
};
exports.down = function (knex) {
    return knex.schema.alterTable('contacts', (table) => {
        table.dropColumn('code');
    });
};
//# sourceMappingURL=20250326120000_add_contact_code_to_contacts.js.map