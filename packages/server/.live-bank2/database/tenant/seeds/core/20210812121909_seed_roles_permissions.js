"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class SeedRolesAndPermissions extends TenantSeeder_1.TenantSeeder {
    async up(knex) {
        return knex('role_permissions').insert([
            { roleId: 2, subject: 'SaleInvoice', ability: 'create' },
            { roleId: 2, subject: 'SaleInvoice', ability: 'delete' },
            { roleId: 2, subject: 'SaleInvoice', ability: 'view' },
            { roleId: 2, subject: 'SaleInvoice', ability: 'edit' },
            { roleId: 2, subject: 'SaleEstimate', ability: 'create' },
            { roleId: 2, subject: 'SaleEstimate', ability: 'delete' },
            { roleId: 2, subject: 'SaleEstimate', ability: 'view' },
            { roleId: 2, subject: 'SaleEstimate', ability: 'edit' },
            { roleId: 2, subject: 'SaleReceipt', ability: 'create' },
            { roleId: 2, subject: 'SaleReceipt', ability: 'delete' },
            { roleId: 2, subject: 'SaleReceipt', ability: 'view' },
            { roleId: 2, subject: 'SaleReceipt', ability: 'edit' },
            { roleId: 2, subject: 'PaymentReceive', ability: 'create' },
            { roleId: 2, subject: 'PaymentReceive', ability: 'delete' },
            { roleId: 2, subject: 'PaymentReceive', ability: 'view' },
            { roleId: 2, subject: 'PaymentReceive', ability: 'edit' },
            { roleId: 2, subject: 'Bill', ability: 'create' },
            { roleId: 2, subject: 'Bill', ability: 'delete' },
            { roleId: 2, subject: 'Bill', ability: 'view' },
            { roleId: 2, subject: 'Bill', ability: 'edit' },
            { roleId: 2, subject: 'PaymentMade', ability: 'create' },
            { roleId: 2, subject: 'PaymentMade', ability: 'delete' },
            { roleId: 2, subject: 'PaymentMade', ability: 'view' },
            { roleId: 2, subject: 'PaymentMade', ability: 'edit' },
            { roleId: 2, subject: 'RecurringInvoice', ability: 'create' },
            { roleId: 2, subject: 'RecurringInvoice', ability: 'delete' },
            { roleId: 2, subject: 'RecurringInvoice', ability: 'view' },
            { roleId: 2, subject: 'RecurringInvoice', ability: 'edit' },
            { roleId: 2, subject: 'RecurringJournal', ability: 'create' },
            { roleId: 2, subject: 'RecurringJournal', ability: 'delete' },
            { roleId: 2, subject: 'RecurringJournal', ability: 'view' },
            { roleId: 2, subject: 'RecurringJournal', ability: 'edit' },
        ]);
    }
}
exports.default = SeedRolesAndPermissions;
//# sourceMappingURL=20210812121909_seed_roles_permissions.js.map