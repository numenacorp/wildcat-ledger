"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class SeedSettings extends TenantSeeder_1.TenantSeeder {
    async up(knex) {
        const costAccount = await knex('accounts')
            .where('slug', 'cost-of-goods-sold')
            .first();
        const sellAccount = await knex('accounts')
            .where('slug', 'sales-of-product-income')
            .first();
        const inventoryAccount = await knex('accounts')
            .where('slug', 'inventory-asset')
            .first();
        const settings = [
            { group: 'items', key: 'preferred_sell_account', value: sellAccount?.id },
            { group: 'items', key: 'preferred_cost_account', value: costAccount?.id },
            {
                group: 'items',
                key: 'preferred_inventory_account',
                value: inventoryAccount?.id,
            },
        ];
        return knex('settings').insert(settings);
    }
}
exports.default = SeedSettings;
//# sourceMappingURL=20200810121909_seed_items_settings.js.map