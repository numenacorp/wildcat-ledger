exports.up = function (knex) {
    return knex.schema.table('payment_receives', (table) => {
        table.string('stripe_pintent_id').nullable();
    });
};
exports.down = function (knex) {
    return knex.schema.table('payment_receives', (table) => {
        table.dropColumn('stripe_pintent_id');
    });
};
//# sourceMappingURL=20240909101051_add_stripe_pintent_id_to_payments_received.js.map