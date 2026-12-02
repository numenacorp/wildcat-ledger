"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingCategoryTransformer = exports.TrackingCategoryOptionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const utils_1 = require("../utils");
class TrackingCategoryOptionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['active'];
        };
        this.active = (option) => {
            return Boolean(option.active);
        };
    }
}
exports.TrackingCategoryOptionTransformer = TrackingCategoryOptionTransformer;
class TrackingCategoryTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.transform = (category) => {
            return {
                ...category,
                active: Boolean(category.active),
                modules: (0, utils_1.normalizeTrackingCategoryModules)(category.modules),
                options: this.item(category.options ?? [], new TrackingCategoryOptionTransformer()),
            };
        };
    }
}
exports.TrackingCategoryTransformer = TrackingCategoryTransformer;
//# sourceMappingURL=TrackingCategoryTransformer.js.map