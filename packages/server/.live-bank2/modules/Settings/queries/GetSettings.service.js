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
exports.GetSettingsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Settings_types_1 = require("../Settings.types");
let GetSettingsService = class GetSettingsService {
    constructor(settingsStore, configService) {
        this.settingsStore = settingsStore;
        this.configService = configService;
    }
    async execute() {
        const settings = await (await this.settingsStore()).all();
        const smsConfig = this.configService.get('sms', {
            accountSid: '',
            authToken: '',
            fromNumber: '',
        });
        const isEnvCredentialsActive = Boolean(smsConfig.accountSid && smsConfig.authToken && smsConfig.fromNumber);
        return [
            ...settings,
            {
                key: 'is_env_credentials_active',
                value: isEnvCredentialsActive,
                group: 'sms-integration',
            },
        ];
    }
};
exports.GetSettingsService = GetSettingsService;
exports.GetSettingsService = GetSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function, config_1.ConfigService])
], GetSettingsService);
//# sourceMappingURL=GetSettings.service.js.map