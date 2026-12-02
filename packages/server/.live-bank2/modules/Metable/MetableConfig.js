"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetableConfig = void 0;
const lodash_1 = require("lodash");
class MetableConfig {
    constructor(config) {
        this.setConfig(config);
    }
    setConfig(config) {
        this.config = config;
    }
    getMetaConfig(key, group, accessor) {
        const configGroup = (0, lodash_1.get)(this.config, group);
        const config = (0, lodash_1.get)(configGroup, key);
        return accessor ? (0, lodash_1.get)(config, accessor) : config;
    }
    getMetaType(key, group) {
        return this.getMetaConfig(key, group, 'type');
    }
}
exports.MetableConfig = MetableConfig;
//# sourceMappingURL=MetableConfig.js.map