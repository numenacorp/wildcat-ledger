"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
const TaxRates_1 = require("../data/TaxRates");
class SeedTaxRates extends TenantSeeder_1.TenantSeeder {
    up(knex) {
        return knex('tax_rates').then(async () => {
            return knex('tax_rates').insert(TaxRates_1.InitialTaxRates);
        });
    }
}
exports.default = SeedTaxRates;
//# sourceMappingURL=20230912121909_seed_tax_rates.js.map