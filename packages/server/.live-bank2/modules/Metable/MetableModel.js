"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Metable = void 0;
class Metable {
    static get modifiers() {
        return {
            whereKey(builder, key) {
                builder.where('key', key);
            },
        };
    }
}
exports.Metable = Metable;
//# sourceMappingURL=MetableModel.js.map