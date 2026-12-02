"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class SeedSettings extends TenantSeeder_1.TenantSeeder {
    up() {
        const settings = [
            { group: 'organization', key: 'accounting_basis', value: 'accrual' },
            { group: 'accounts', key: 'account_code_unique', value: true },
            { group: 'manual_journals', key: 'next_number', value: '00001' },
            { group: 'manual_journals', key: 'number_prefix', value: 'J-' },
            { group: 'manual_journals', key: 'auto_increment', value: true },
            { group: 'sales_invoices', key: 'next_number', value: '00001' },
            { group: 'sales_invoices', key: 'number_prefix', value: 'INV-' },
            { group: 'sales_invoices', key: 'auto_increment', value: true },
            { group: 'sales_receipts', key: 'next_number', value: '00001' },
            { group: 'sales_receipts', key: 'number_prefix', value: 'REC-' },
            { group: 'sales_receipts', key: 'auto_increment', value: true },
            { group: 'sales_estimates', key: 'next_number', value: '00001' },
            { group: 'sales_estimates', key: 'number_prefix', value: 'EST-' },
            { group: 'sales_estimates', key: 'auto_increment', value: true },
            { group: 'payment_receives', key: 'number_prefix', value: 'PAY-' },
            { group: 'payment_receives', key: 'next_number', value: '00001' },
            { group: 'payment_receives', key: 'auto_increment', value: true },
            { group: 'cashflow', key: 'number_prefix', value: 'CF-' },
            { group: 'cashflow', key: 'next_number', value: '00001' },
            { group: 'cashflow', key: 'auto_increment', value: true },
            { group: 'warehouse_transfers', key: 'next_number', value: '00001' },
            { group: 'warehouse_transfers', key: 'number_prefix', value: 'WT-' },
            { group: 'warehouse_transfers', key: 'auto_increment', value: true },
        ];
        return this.knex('settings').insert(settings);
    }
}
exports.default = SeedSettings;
//# sourceMappingURL=20200810121809_seed_settings.js.map