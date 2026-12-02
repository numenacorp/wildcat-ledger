"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelEntityNotFound = void 0;
class ModelEntityNotFound extends Error {
    constructor(entityId, message) {
        message = message || `Entity with id ${entityId} does not exist`;
        super(message);
    }
}
exports.ModelEntityNotFound = ModelEntityNotFound;
//# sourceMappingURL=ModelEntityNotFound.js.map