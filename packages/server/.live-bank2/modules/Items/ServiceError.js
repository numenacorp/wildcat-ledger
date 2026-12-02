"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceError = void 0;
const common_1 = require("@nestjs/common");
class ServiceError extends Error {
    constructor(errorType, message, payload, httpStatus) {
        super(message);
        this.errorType = errorType;
        this.message = message || null;
        this.payload = payload;
        this.httpStatus = httpStatus || common_1.HttpStatus.BAD_REQUEST;
    }
    getStatus() {
        return this.httpStatus;
    }
}
exports.ServiceError = ServiceError;
//# sourceMappingURL=ServiceError.js.map