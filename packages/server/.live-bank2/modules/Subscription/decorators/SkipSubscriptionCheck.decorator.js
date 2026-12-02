"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkipSubscriptionCheck = exports.SKIP_SUBSCRIPTION_CHECK_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.SKIP_SUBSCRIPTION_CHECK_KEY = 'SKIP_SUBSCRIPTION_CHECK';
const SkipSubscriptionCheck = () => (0, common_1.SetMetadata)(exports.SKIP_SUBSCRIPTION_CHECK_KEY, true);
exports.SkipSubscriptionCheck = SkipSubscriptionCheck;
//# sourceMappingURL=SkipSubscriptionCheck.decorator.js.map