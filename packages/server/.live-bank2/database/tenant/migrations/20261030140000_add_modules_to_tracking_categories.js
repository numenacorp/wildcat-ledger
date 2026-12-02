exports.up = async function (knex) {
    await knex.schema.alterTable('tracking_categories', (table) => {
        table.json('modules').nullable().after('description');
    });
    await knex('tracking_categories').update({
        modules: JSON.stringify([
            'manual_journals',
            'sale_invoices',
            'sale_estimates',
        ]),
    });
};
exports.down = async function (knex) {
    await knex.schema.alterTable('tracking_categories', (table) => {
        table.dropColumn('modules');
    });
};
//# sourceMappingURL=20261030140000_add_modules_to_tracking_categories.js.map