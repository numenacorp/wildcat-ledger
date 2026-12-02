"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantSeeder = void 0;
const Seeder_1 = require("./Seeder");
class TenantSeeder extends Seeder_1.Seeder {
    constructor(knex) {
        super(knex);
        this.knex = knex;
    }
    setI18n(i18n) {
        this.i18n = i18n;
    }
    setModels(models) {
        this.models = models;
    }
    setTenant(tenant) {
        this.tenant = tenant;
    }
}
exports.TenantSeeder = TenantSeeder;
//# sourceMappingURL=TenantSeeder.js.map