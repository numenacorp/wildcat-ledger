"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateInvalidPermissions = void 0;
exports.transformAbilitySchemaToMap = transformAbilitySchemaToMap;
exports.getInvalidPermissions = getInvalidPermissions;
const lodash_1 = require("lodash");
const AbilitySchema_1 = require("./AbilitySchema");
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
function transformAbilitySchemaToMap(schema) {
    return (0, lodash_1.keyBy)(schema.map((item) => ({
        ...item,
        abilities: (0, lodash_1.keyBy)(item.abilities, 'key'),
        extraAbilities: (0, lodash_1.keyBy)(item.extraAbilities, 'key'),
    })), 'subject');
}
function getInvalidPermissions(schema, permissions) {
    const schemaMap = transformAbilitySchemaToMap(schema);
    return permissions.filter((permission) => {
        const { subject, ability } = permission;
        if (!schemaMap[subject] ||
            (!schemaMap[subject].abilities[ability] &&
                !schemaMap[subject].extraAbilities[ability])) {
            return true;
        }
        return false;
    });
}
const validateInvalidPermissions = (permissions) => {
    const invalidPerms = getInvalidPermissions(AbilitySchema_1.AbilitySchema, permissions);
    if (invalidPerms.length > 0) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALIDATE_PERMISSIONS, null, {
            invalidPermissions: invalidPerms,
        });
    }
};
exports.validateInvalidPermissions = validateInvalidPermissions;
//# sourceMappingURL=utils.js.map