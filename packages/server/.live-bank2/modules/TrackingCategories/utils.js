"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAssignedTrackingCategoryIds = exports.isTrackingCategoryAvailableForModule = exports.normalizeTrackingCategoryModules = void 0;
const lodash_1 = require("lodash");
const TrackingCategory_types_1 = require("./types/TrackingCategory.types");
const normalizeTrackingCategoryModules = (modules) => {
    if (modules === undefined || modules === null) {
        return [...TrackingCategory_types_1.TRACKING_CATEGORY_MODULES];
    }
    return TrackingCategory_types_1.TRACKING_CATEGORY_MODULES.filter((module) => modules.includes(module));
};
exports.normalizeTrackingCategoryModules = normalizeTrackingCategoryModules;
const isTrackingCategoryAvailableForModule = (category, module) => {
    return (0, exports.normalizeTrackingCategoryModules)(category.modules).includes(module);
};
exports.isTrackingCategoryAvailableForModule = isTrackingCategoryAvailableForModule;
const getAssignedTrackingCategoryIds = (entries = []) => {
    return (0, lodash_1.uniq)(entries.flatMap((entry) => (entry.trackingCategories ?? []).map((assignment) => assignment.categoryId)));
};
exports.getAssignedTrackingCategoryIds = getAssignedTrackingCategoryIds;
//# sourceMappingURL=utils.js.map