exports.up = function (knex) {
    return knex('accounts')
        .where('account_type', 'none-current-asset')
        .update({ account_type: 'non-current-asset' });
};
exports.down = function (knex) {
    return knex('accounts')
        .where('account_type', 'non-current-asset')
        .update({ account_type: 'none-current-asset' });
};
//# sourceMappingURL=20260316000000_fix_account_type_typos.js.map