"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseJsonSafe = void 0;
const parseJsonSafe = (value) => {
    try {
        return JSON.parse(value);
    }
    catch {
        return null;
    }
};
exports.parseJsonSafe = parseJsonSafe;
//# sourceMappingURL=parse-json.js.map