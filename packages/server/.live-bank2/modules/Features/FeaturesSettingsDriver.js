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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeaturesSettingsDriver = void 0;
const FeaturesConfigureManager_1 = require("./FeaturesConfigureManager");
const common_1 = require("@nestjs/common");
const Settings_types_1 = require("../Settings/Settings.types");
const FeaturesConfigure_1 = require("./FeaturesConfigure");
let FeaturesSettingsDriver = class FeaturesSettingsDriver {
    constructor(configure, featuresConfigure, settings) {
        this.configure = configure;
        this.featuresConfigure = featuresConfigure;
        this.settings = settings;
    }
    async turnOn(feature) {
        const settingsStore = await this.settings();
        settingsStore.set({ group: 'features', key: feature, value: true });
    }
    async turnOff(feature) {
        const settingsStore = await this.settings();
        settingsStore.set({ group: 'features', key: feature, value: false });
    }
    async accessible(feature) {
        const settingsStore = await this.settings();
        const defaultValue = this.configure.getFeatureConfigure(feature, 'defaultValue');
        return settingsStore.get({ group: 'features', key: feature }, defaultValue);
    }
    async all() {
        const mappedOpers = this.featuresConfigure
            .getConfigure()
            .map(async (featureConfigure) => {
            const { name, defaultValue } = featureConfigure;
            const isAccessible = await this.accessible(featureConfigure.name);
            return { name, isAccessible, defaultAccessible: defaultValue };
        });
        return Promise.all(mappedOpers);
    }
};
exports.FeaturesSettingsDriver = FeaturesSettingsDriver;
exports.FeaturesSettingsDriver = FeaturesSettingsDriver = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [FeaturesConfigureManager_1.FeaturesConfigureManager,
        FeaturesConfigure_1.FeaturesConfigure, Function])
], FeaturesSettingsDriver);
//# sourceMappingURL=FeaturesSettingsDriver.js.map