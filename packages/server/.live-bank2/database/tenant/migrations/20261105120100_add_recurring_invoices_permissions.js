const ABILITIES = ['View', 'Create', 'Edit', 'Delete'];
const SUBJECT = 'RecurringInvoice';
exports.up = async function (knex) {
    const staffRoles = await knex('roles').where('slug', 'staff').select('id');
    for (const role of staffRoles) {
        for (const ability of ABILITIES) {
            const existing = await knex('role_permissions')
                .where({
                role_id: role.id,
                subject: SUBJECT,
                ability,
            })
                .first();
            if (!existing) {
                await knex('role_permissions').insert({
                    role_id: role.id,
                    subject: SUBJECT,
                    ability,
                    value: true,
                });
            }
        }
    }
};
exports.down = async function (knex) {
    await knex('role_permissions')
        .where({ subject: SUBJECT })
        .whereIn('ability', ABILITIES)
        .del();
};
//# sourceMappingURL=20261105120100_add_recurring_invoices_permissions.js.map