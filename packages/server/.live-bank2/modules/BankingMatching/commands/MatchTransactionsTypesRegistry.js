"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchTransactionsTypesRegistry = void 0;
const lodash_1 = require("lodash");
class MatchTransactionsTypesRegistry {
    constructor() {
        this.importables = {};
    }
    static getInstance() {
        if (!MatchTransactionsTypesRegistry.instance) {
            MatchTransactionsTypesRegistry.instance =
                new MatchTransactionsTypesRegistry();
        }
        return MatchTransactionsTypesRegistry.instance;
    }
    register(resource, importable) {
        const _resource = this.sanitizeResourceName(resource);
        this.importables[_resource] = importable;
    }
    get(name) {
        const _name = this.sanitizeResourceName(name);
        return this.importables[_name];
    }
    sanitizeResourceName(resource) {
        return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(resource));
    }
}
exports.MatchTransactionsTypesRegistry = MatchTransactionsTypesRegistry;
//# sourceMappingURL=MatchTransactionsTypesRegistry.js.map