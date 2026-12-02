"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequirePermission = exports.REQUIRED_PERMISSION_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.REQUIRED_PERMISSION_KEY = 'requiredPermission';
const RequirePermission = (ability, subject) => (0, common_1.SetMetadata)(exports.REQUIRED_PERMISSION_KEY, { ability, subject });
exports.RequirePermission = RequirePermission;
//# sourceMappingURL=RequirePermission.decorator.js.map