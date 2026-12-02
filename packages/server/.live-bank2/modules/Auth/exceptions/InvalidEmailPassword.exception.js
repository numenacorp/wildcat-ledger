"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidEmailPasswordException = void 0;
const common_1 = require("@nestjs/common");
const Auth_constants_1 = require("../Auth.constants");
class InvalidEmailPasswordException extends common_1.UnauthorizedException {
    constructor(email) {
        super({
            statusCode: 401,
            error: 'Unauthorized',
            message: `Invalid email or password for ${email}`,
            code: Auth_constants_1.ERRORS.INVALID_DETAILS,
        });
    }
}
exports.InvalidEmailPasswordException = InvalidEmailPasswordException;
//# sourceMappingURL=InvalidEmailPassword.exception.js.map