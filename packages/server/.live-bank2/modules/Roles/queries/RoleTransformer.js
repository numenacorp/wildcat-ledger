"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class RoleTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['name', 'description'];
        };
    }
    name(role) {
        return role.predefined ? this.context.i18n.t(role.name) : role.name;
    }
    description(role) {
        return role.predefined
            ? this.context.i18n.t(role.description)
            : role.description;
    }
}
exports.RoleTransformer = RoleTransformer;
//# sourceMappingURL=RoleTransformer.js.map