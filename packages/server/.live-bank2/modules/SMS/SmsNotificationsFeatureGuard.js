"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsNotificationsFeatureGuard = exports.SMS_NOTIFICATIONS_ERRORS = void 0;
const common_1 = require("@nestjs/common");
const Features_1 = require("../../common/types/Features");
const FeaturesManager_1 = require("../Features/FeaturesManager");
const ServiceError_1 = require("../Items/ServiceError");
exports.SMS_NOTIFICATIONS_ERRORS = {
    SMS_NOTIFICATIONS_FEATURE_NOT_ENABLED: 'SMS_NOTIFICATIONS_FEATURE_NOT_ENABLED',
};
let SmsNotificationsFeatureGuard = class SmsNotificationsFeatureGuard {
    constructor(featuresManager) {
        this.featuresManager = featuresManager;
    }
    async canActivate(_context) {
        const isAccessible = await this.featuresManager.accessible(Features_1.Features.SMS_NOTIFICATIONS);
        if (!isAccessible) {
            throw new ServiceError_1.ServiceError(exports.SMS_NOTIFICATIONS_ERRORS.SMS_NOTIFICATIONS_FEATURE_NOT_ENABLED, 'The SMS notifications feature is not enabled.');
        }
        return true;
    }
};
exports.SmsNotificationsFeatureGuard = SmsNotificationsFeatureGuard;
exports.SmsNotificationsFeatureGuard = SmsNotificationsFeatureGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FeaturesManager_1.FeaturesManager])
], SmsNotificationsFeatureGuard);
//# sourceMappingURL=SmsNotificationsFeatureGuard.js.map