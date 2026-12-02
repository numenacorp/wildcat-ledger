"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TenantSeeder_1 = require("../../../../libs/migration-seed/TenantSeeder");
class SeedRolesAndPermissions extends TenantSeeder_1.TenantSeeder {
    async up(knex) {
        return knex('roles').insert([
            {
                id: 1,
                name: 'role.admin.name',
                predefined: true,
                slug: 'admin',
                description: 'role.admin.desc',
            },
            {
                id: 2,
                name: 'role.staff.name',
                predefined: true,
                slug: 'staff',
                description: 'role.staff.desc',
            },
        ]);
    }
}
exports.default = SeedRolesAndPermissions;
//# sourceMappingURL=20210810121909_seed_roles.js.map