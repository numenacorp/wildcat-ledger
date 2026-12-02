"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class SeedCustomerVendorCreditSettings extends TenantSeeder_1.TenantSeeder {
    up() {
        const settings = [
            { group: 'credit_note', key: 'number_prefix', value: 'CN-' },
            { group: 'credit_note', key: 'next_number', value: '00001' },
            { group: 'credit_note', key: 'auto_increment', value: true },
            { group: 'vendor_credit', key: 'number_prefix', value: 'VC-' },
            { group: 'vendor_credit', key: 'next_number', value: '00001' },
            { group: 'vendor_credit', key: 'auto_increment', value: true },
        ];
        return this.knex('settings').insert(settings);
    }
}
exports.default = SeedCustomerVendorCreditSettings;
//# sourceMappingURL=20210912121909_seed_credit_settings.js.map