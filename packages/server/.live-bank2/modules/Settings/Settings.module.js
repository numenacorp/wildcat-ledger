"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsModule = void 0;
const common_1 = require("@nestjs/common");
const Setting_repository_1 = require("./repositories/Setting.repository");
const SettingsStore_1 = require("./SettingsStore");
const SettingsApplication_service_1 = require("./SettingsApplication.service");
const SaveSettings_service_1 = require("./commands/SaveSettings.service");
const Settings_controller_1 = require("./Settings.controller");
const Settings_types_1 = require("./Settings.types");
const GetSettings_service_1 = require("./queries/GetSettings.service");
const SmsNotificationSettings_service_1 = require("./SmsNotificationSettings.service");
const nestjs_cls_1 = require("nestjs-cls");
const SMS_module_1 = require("../SMS/SMS.module");
const Features_module_1 = require("../Features/Features.module");
let SettingsModule = class SettingsModule {
};
exports.SettingsModule = SettingsModule;
exports.SettingsModule = SettingsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            nestjs_cls_1.ClsModule.forFeatureAsync({
                provide: Settings_types_1.SETTINGS_PROVIDER,
                inject: [Setting_repository_1.SettingRepository],
                useFactory: (settingRepository) => async () => {
                    const settings = new SettingsStore_1.SettingsStore(settingRepository);
                    await settings.load();
                    return settings;
                },
                global: true,
                strict: true,
                type: 'function',
            }),
            SMS_module_1.SMSModule,
            Features_module_1.FeaturesModule,
        ],
        providers: [
            Setting_repository_1.SettingRepository,
            GetSettings_service_1.GetSettingsService,
            SettingsApplication_service_1.SettingsApplicationService,
            SaveSettings_service_1.SaveSettingsService,
            SmsNotificationSettings_service_1.SmsNotificationSettingsService,
        ],
        exports: [Setting_repository_1.SettingRepository, SmsNotificationSettings_service_1.SmsNotificationSettingsService],
        controllers: [Settings_controller_1.SettingsController],
    })
], SettingsModule);
//# sourceMappingURL=Settings.module.js.map