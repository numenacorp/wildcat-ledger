"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelHasRelationsError = void 0;
class ModelHasRelationsError extends Error {
    constructor(type = 'ModelHasRelations', message) {
        message = message || `Entity has relations`;
        super(message);
        this.type = type;
    }
}
exports.ModelHasRelationsError = ModelHasRelationsError;
//# sourceMappingURL=ModelHasRelations.exception.js.map