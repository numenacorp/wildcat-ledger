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
exports.SettingsController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const SettingsApplication_service_1 = require("./SettingsApplication.service");
const Settings_types_1 = require("./Settings.types");
const SmsNotificationSettings_service_1 = require("./SmsNotificationSettings.service");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const SettingsResponse_dto_1 = require("./dtos/SettingsResponse.dto");
const SmsNotificationSettings_dto_1 = require("./dtos/SmsNotificationSettings.dto");
const SmsNotificationsFeatureGuard_1 = require("../SMS/SmsNotificationsFeatureGuard");
let SettingsController = class SettingsController {
    constructor(settingsApplicationService, smsNotificationSettingsService) {
        this.settingsApplicationService = settingsApplicationService;
        this.smsNotificationSettingsService = smsNotificationSettingsService;
    }
    async saveSettings(settingsDTO) {
        return this.settingsApplicationService.saveSettings(settingsDTO);
    }
    async getSettings() {
        return this.settingsApplicationService.getSettings();
    }
    async getSmsNotifications() {
        return this.smsNotificationSettingsService.getSmsNotifications();
    }
    async getSmsNotification(key) {
        return this.smsNotificationSettingsService.getSmsNotification(key);
    }
    async editSmsNotification(dto) {
        const { key, ...values } = dto;
        return this.smsNotificationSettingsService.editSmsNotification(key, values);
    }
};
exports.SettingsController = SettingsController;
__decorate([
    (0, common_1.Put)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    (0, swagger_1.ApiOperation)({ summary: 'Save the given settings.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "saveSettings", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the settings.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The settings list.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(SettingsResponse_dto_1.SettingItemDto) },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "getSettings", null);
__decorate([
    (0, common_1.Get)('sms-notifications'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves SMS notifications settings.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The SMS notifications settings list.',
        type: [SmsNotificationSettings_dto_1.SmsNotificationSettingResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "getSmsNotifications", null);
__decorate([
    (0, common_1.Get)('sms-notification/:key'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves a single SMS notification setting.' }),
    (0, swagger_1.ApiParam)({
        name: 'key',
        required: true,
        type: String,
        description: 'The SMS notification key.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The SMS notification setting.',
        type: SmsNotificationSettings_dto_1.SmsNotificationSettingResponseDto,
    }),
    __param(0, (0, common_1.Param)('key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "getSmsNotification", null);
__decorate([
    (0, common_1.Post)('sms-notification'),
    (0, common_1.UseGuards)(SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    (0, swagger_1.ApiOperation)({ summary: 'Edits a single SMS notification setting.' }),
    (0, swagger_1.ApiBody)({ type: SmsNotificationSettings_dto_1.EditSmsNotificationBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The SMS notification setting.',
        type: SmsNotificationSettings_dto_1.SmsNotificationSettingResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SmsNotificationSettings_dto_1.EditSmsNotificationBodyDto]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "editSmsNotification", null);
exports.SettingsController = SettingsController = __decorate([
    (0, common_1.Controller)('settings'),
    (0, swagger_1.ApiTags)('Settings'),
    (0, swagger_1.ApiExtraModels)(SettingsResponse_dto_1.SettingItemDto, SmsNotificationSettings_dto_1.SmsNotificationSettingResponseDto, SmsNotificationSettings_dto_1.SmsNotificationAllowedVariableDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [SettingsApplication_service_1.SettingsApplicationService,
        SmsNotificationSettings_service_1.SmsNotificationSettingsService])
], SettingsController);
//# sourceMappingURL=Settings.controller.js.map