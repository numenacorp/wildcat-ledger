exports.up = (knex) => {
    return knex.schema.table('expense_transaction_categories', (table) => {
        table.integer('projectId').unsigned().references('id').inTable('projects');
    });
};
exports.down = (_knex) => { };
//# sourceMappingURL=20220429121922_add_project_id_to_expense_lines.js.map