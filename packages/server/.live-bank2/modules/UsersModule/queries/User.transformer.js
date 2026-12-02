"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class UserTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['role'];
        };
        this.includeAttributes = () => {
            return ['roleName', 'roleDescription', 'roleSlug'];
        };
    }
    roleName(user) {
        return user.role.predefined
            ? this.context.i18n.t(user.role.name)
            : user.role.name;
    }
    roleDescription(user) {
        return user.role.predefined
            ? this.context.i18n.t(user.role.description)
            : user.role.description;
    }
    roleSlug(user) {
        return user.role.slug;
    }
}
exports.UserTransformer = UserTransformer;
//# sourceMappingURL=User.transformer.js.map