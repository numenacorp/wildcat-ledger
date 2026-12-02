"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PASSWORD_MAX_LENGTH = exports.PASSWORD_MIN_LENGTH = void 0;
exports.IsValidPassword = IsValidPassword;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
exports.PASSWORD_MIN_LENGTH = 10;
exports.PASSWORD_MAX_LENGTH = 128;
function IsValidPassword() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MinLength)(exports.PASSWORD_MIN_LENGTH), (0, class_validator_1.MaxLength)(exports.PASSWORD_MAX_LENGTH));
}
//# sourceMappingURL=password.policy.js.map