"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class UpdateTaxPayableAccount extends TenantSeeder_1.TenantSeeder {
    up(knex) {
        return knex('accounts').then(async () => {
            return knex('accounts').where('slug', 'tax-payable').update({
                account_type: 'tax-payable',
            });
        });
    }
}
exports.default = UpdateTaxPayableAccount;
//# sourceMappingURL=20230912121909_update_tax_payable_account.js.map