exports.up = async function (knex) {
    await knex.schema.createTable('ext_tracking_category_names', (table) => {
        table.integer('category_id').unsigned().notNullable().primary();
        table.string('name', 255).notNullable();
    });
    const links = await knex('ext_tracking_links').orderBy('id');
    const latest = new Map();
    links.forEach((link) => latest.set(`${link.lineId}:${link.categoryId}`, link.id));
    const stale = links
        .filter((link) => latest.get(`${link.lineId}:${link.categoryId}`) !== link.id)
        .map((link) => link.id);
    const held = await knex('manual_journal_entry_tracking_categories as t')
        .join('ext_lines as l', 'l.entry_id', 't.manual_journal_entry_id')
        .where('l.kind', 'manual_journal_entry')
        .select('l.id as lineId', 't.category_id as categoryId', 't.option_id as optionId');
    const missing = held.filter((row) => !latest.has(`${row.lineId}:${row.categoryId}`));
    for (let i = 0; i < stale.length; i += 1000) {
        await knex('ext_tracking_links')
            .whereIn('id', stale.slice(i, i + 1000))
            .delete();
    }
    for (let i = 0; i < missing.length; i += 1000) {
        await knex('ext_tracking_links').insert(missing.slice(i, i + 1000).map((row) => ({
            lineId: row.lineId,
            categoryId: row.categoryId,
            optionId: row.optionId,
        })));
    }
    await knex.schema.alterTable('ext_tracking_links', (table) => {
        table.unique(['line_id', 'category_id'], {
            indexName: 'ext_tracking_links_line_category_unique',
        });
    });
};
exports.down = async function (knex) {
    await knex.schema.alterTable('ext_tracking_links', (table) => {
        table.dropUnique(['line_id', 'category_id'], 'ext_tracking_links_line_category_unique');
    });
    await knex.schema.dropTableIfExists('ext_tracking_category_names');
};
//# sourceMappingURL=20261111170000_ledger_ext_add_tracking_link_ids.js.map