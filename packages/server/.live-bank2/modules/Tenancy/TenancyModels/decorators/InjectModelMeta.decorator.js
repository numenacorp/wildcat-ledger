"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InjectModelMeta = InjectModelMeta;
function InjectModelMeta(value) {
    return function (target) {
        Object.defineProperty(target, 'meta', {
            get: function () {
                return value;
            },
            enumerable: true,
            configurable: true,
        });
    };
}
//# sourceMappingURL=InjectModelMeta.decorator.js.map