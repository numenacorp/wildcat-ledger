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
exports.TrackingCategoriesFeatureGuard = void 0;
const common_1 = require("@nestjs/common");
const Features_1 = require("../../common/types/Features");
const FeaturesManager_1 = require("../Features/FeaturesManager");
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
let TrackingCategoriesFeatureGuard = class TrackingCategoriesFeatureGuard {
    constructor(featuresManager) {
        this.featuresManager = featuresManager;
    }
    async canActivate(_context) {
        const isAccessible = await this.featuresManager.accessible(Features_1.Features.TRACKING_CATEGORIES);
        if (!isAccessible) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRACKING_CATEGORIES_FEATURE_NOT_ENABLED, 'The tracking categories feature is not enabled.');
        }
        return true;
    }
};
exports.TrackingCategoriesFeatureGuard = TrackingCategoriesFeatureGuard;
exports.TrackingCategoriesFeatureGuard = TrackingCategoriesFeatureGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FeaturesManager_1.FeaturesManager])
], TrackingCategoriesFeatureGuard);
//# sourceMappingURL=TrackingCategoriesFeatureGuard.js.map