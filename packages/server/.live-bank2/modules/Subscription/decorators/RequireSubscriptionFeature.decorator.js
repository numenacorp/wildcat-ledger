"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequireSubscriptionFeature = exports.REQUIRED_SUBSCRIPTION_FEATURE_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.REQUIRED_SUBSCRIPTION_FEATURE_KEY = 'REQUIRED_SUBSCRIPTION_FEATURE';
const RequireSubscriptionFeature = (feature, options = {}) => (0, common_1.SetMetadata)(exports.REQUIRED_SUBSCRIPTION_FEATURE_KEY, { feature, options });
exports.RequireSubscriptionFeature = RequireSubscriptionFeature;
//# sourceMappingURL=RequireSubscriptionFeature.decorator.js.map