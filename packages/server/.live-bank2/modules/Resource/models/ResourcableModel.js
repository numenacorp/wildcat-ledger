"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceableModelMixin = void 0;
const ResourceableModelMixin = (Model) => class ResourceableModel extends Model {
    static get resourceable() {
        return true;
    }
};
exports.ResourceableModelMixin = ResourceableModelMixin;
//# sourceMappingURL=ResourcableModel.js.map