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
exports.SaveSettingsService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Settings_types_1 = require("../Settings.types");
let SaveSettingsService = class SaveSettingsService {
    constructor(settingsStore) {
        this.settingsStore = settingsStore;
    }
    async saveSettings(settingsDTO) {
        const settingsStore = await this.settingsStore();
        const notDefinedOptions = await this.validateNotDefinedSettings(settingsDTO.options);
        const errorReasons = [];
        if (notDefinedOptions.length) {
            errorReasons.push({
                type: 'OPTIONS.KEY.NOT.DEFINED',
                code: 200,
                keys: notDefinedOptions.map((o) => ({ ...(0, lodash_1.pick)(o, ['key', 'group']) })),
            });
        }
        if (errorReasons.length) {
            throw new Error(JSON.stringify(errorReasons));
        }
        settingsDTO.options.forEach((option) => {
            settingsStore.set({ ...option });
        });
        await settingsStore.save();
    }
    async validateNotDefinedSettings(options) {
        const notDefined = [];
        const settingStore = await this.settingsStore();
        options.forEach((option) => {
            const setting = settingStore.config.getMetaConfig(option.key, option.group);
            if (!setting) {
                notDefined.push(option);
            }
        });
        return notDefined;
    }
};
exports.SaveSettingsService = SaveSettingsService;
exports.SaveSettingsService = SaveSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function])
], SaveSettingsService);
//# sourceMappingURL=SaveSettings.service.js.map