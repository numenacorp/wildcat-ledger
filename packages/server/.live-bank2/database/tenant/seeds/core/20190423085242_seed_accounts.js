"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
const accounts_1 = require("../data/accounts");
class SeedAccounts extends TenantSeeder_1.TenantSeeder {
    up(knex) {
        const data = accounts_1.AccountsData.map((account) => ({
            ...account,
            name: this.i18n.t(account.name),
            description: account.description ? this.i18n.t(account.description) : '',
            currencyCode: this.tenant.metadata.baseCurrency,
            seededAt: new Date(),
        }));
        return knex('accounts').then(async () => {
            return knex('accounts').insert(data);
        });
    }
}
exports.default = SeedAccounts;
//# sourceMappingURL=20190423085242_seed_accounts.js.map