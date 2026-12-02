"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserNotFoundException = void 0;
const common_1 = require("@nestjs/common");
const Auth_constants_1 = require("../Auth.constants");
class UserNotFoundException extends common_1.UnauthorizedException {
    constructor(identifier) {
        super({
            statusCode: 401,
            error: 'Unauthorized',
            message: `User not found: ${identifier}`,
            code: Auth_constants_1.ERRORS.USER_NOT_FOUND,
        });
    }
}
exports.UserNotFoundException = UserNotFoundException;
//# sourceMappingURL=UserNotFound.exception.js.map