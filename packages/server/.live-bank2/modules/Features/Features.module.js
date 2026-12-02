"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeaturesModule = void 0;
const common_1 = require("@nestjs/common");
const FeaturesConfigureManager_1 = require("./FeaturesConfigureManager");
const FeaturesManager_1 = require("./FeaturesManager");
const FeaturesSettingsDriver_1 = require("./FeaturesSettingsDriver");
const FeaturesConfigure_1 = require("./FeaturesConfigure");
let FeaturesModule = class FeaturesModule {
};
exports.FeaturesModule = FeaturesModule;
exports.FeaturesModule = FeaturesModule = __decorate([
    (0, common_1.Module)({
        providers: [
            FeaturesManager_1.FeaturesManager,
            FeaturesSettingsDriver_1.FeaturesSettingsDriver,
            FeaturesConfigureManager_1.FeaturesConfigureManager,
            FeaturesConfigure_1.FeaturesConfigure,
        ],
        exports: [FeaturesManager_1.FeaturesManager],
    })
], FeaturesModule);
//# sourceMappingURL=Features.module.js.map