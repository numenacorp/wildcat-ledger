exports.up = function (knex) {
    return knex.raw("UPDATE `CONTACTS` SET `code` = NULL WHERE `code` = ''");
};
exports.down = function (_knex) {
    return Promise.resolve();
};
//# sourceMappingURL=20260811000000_contacts_blank_code_to_null.js.map