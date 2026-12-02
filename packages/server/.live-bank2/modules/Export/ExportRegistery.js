"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportableRegistry = void 0;
const lodash_1 = require("lodash");
class ExportableRegistry {
    constructor() {
        this.exportables = {};
    }
    static getInstance() {
        if (!ExportableRegistry.instance) {
            ExportableRegistry.instance = new ExportableRegistry();
        }
        return ExportableRegistry.instance;
    }
    registerExportable(resource, importable) {
        const _resource = this.sanitizeResourceName(resource);
        this.exportables[_resource] = importable;
    }
    getExportable(name) {
        const _name = this.sanitizeResourceName(name);
        return this.exportables[_name];
    }
    sanitizeResourceName(resource) {
        return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(resource));
    }
}
exports.ExportableRegistry = ExportableRegistry;
//# sourceMappingURL=ExportRegistery.js.map