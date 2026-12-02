"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InjectModelDefaultViews = InjectModelDefaultViews;
function InjectModelDefaultViews(defaultViews) {
    return function (target) {
        Object.defineProperty(target, 'defaultViews', {
            get: function () {
                return defaultViews;
            },
            enumerable: true,
            configurable: true,
        });
        return target;
    };
}
//# sourceMappingURL=InjectModelDefaultViews.decorator.js.map