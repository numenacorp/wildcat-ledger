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
exports.FeaturesConfigure = void 0;
const Features_1 = require("../../common/types/Features");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let FeaturesConfigure = class FeaturesConfigure {
    constructor(configService) {
        this.configService = configService;
    }
    getConfigure() {
        return [
            {
                name: Features_1.Features.BRANCHES,
                defaultValue: false,
            },
            {
                name: Features_1.Features.WAREHOUSES,
                defaultValue: false,
            },
            {
                name: Features_1.Features.BankSyncing,
                defaultValue: this.configService.get('bankfeed.enabled') ?? false,
            },
            {
                name: Features_1.Features.LANDED_COST,
                defaultValue: false,
            },
            {
                name: Features_1.Features.SMS_NOTIFICATIONS,
                defaultValue: false,
            },
            {
                name: Features_1.Features.SALES_TAX,
                defaultValue: true,
            },
            {
                name: Features_1.Features.TRACKING_CATEGORIES,
                defaultValue: false,
            },
            {
                name: Features_1.Features.RECURRING_JOURNALS,
                defaultValue: false,
            },
        ];
    }
};
exports.FeaturesConfigure = FeaturesConfigure;
exports.FeaturesConfigure = FeaturesConfigure = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], FeaturesConfigure);
//# sourceMappingURL=FeaturesConfigure.js.map