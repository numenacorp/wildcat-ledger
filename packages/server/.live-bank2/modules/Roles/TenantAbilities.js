"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCachedAbility = getCachedAbility;
exports.cacheAbility = cacheAbility;
exports.purgeUserAbility = purgeUserAbility;
exports.purgeTenantAbilities = purgeTenantAbilities;
exports.getAbilityForRole = getAbilityForRole;
const ability_1 = require("@casl/ability");
const LruCache = require("lru-cache");
const MAX_USERS_PER_TENANT = 1000;
const TENANT_ABILITIES_CACHE = new LruCache(1000);
function getTenantAbilitiesCache(organizationId) {
    let cache = TENANT_ABILITIES_CACHE.get(organizationId);
    if (!cache) {
        cache = new LruCache(MAX_USERS_PER_TENANT);
        TENANT_ABILITIES_CACHE.set(organizationId, cache);
    }
    return cache;
}
function getCachedAbility(organizationId, userId) {
    return getTenantAbilitiesCache(organizationId).get(userId);
}
function cacheAbility(organizationId, userId, ability) {
    getTenantAbilitiesCache(organizationId).set(userId, ability);
}
function purgeUserAbility(organizationId, userId) {
    TENANT_ABILITIES_CACHE.get(organizationId)?.del(userId);
}
function purgeTenantAbilities(organizationId) {
    TENANT_ABILITIES_CACHE.del(organizationId);
}
function getAbilityForRole(role) {
    const rules = getAbilitiesRolesConds(role);
    return new ability_1.Ability(rules);
}
function getAbilitiesRolesConds(role) {
    switch (role.slug) {
        case 'admin':
            return getSuperAdminRules();
        default:
            return getRulesFromRolePermissions(role.permissions || []);
    }
}
function getSuperAdminRules() {
    return [{ action: 'manage', subject: 'all' }];
}
function getRulesFromRolePermissions(permissions) {
    return permissions
        .filter((permission) => permission.value)
        .map((permission) => {
        return {
            action: permission.ability,
            subject: permission.subject,
        };
    });
}
//# sourceMappingURL=TenantAbilities.js.map