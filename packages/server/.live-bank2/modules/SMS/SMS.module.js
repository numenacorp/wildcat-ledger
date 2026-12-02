"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SMSModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const SmsService_1 = require("./SmsService");
const SMS_processor_1 = require("./SMS.processor");
const SmsIntegrationSettings_service_1 = require("./SmsIntegrationSettings.service");
const SMS_constants_1 = require("./SMS.constants");
const Features_module_1 = require("../Features/Features.module");
const SmsNotificationsFeatureGuard_1 = require("./SmsNotificationsFeatureGuard");
let SMSModule = class SMSModule {
};
exports.SMSModule = SMSModule;
exports.SMSModule = SMSModule = __decorate([
    (0, common_1.Module)({
        imports: [bullmq_1.BullModule.registerQueue({ name: SMS_constants_1.SMS_QUEUE }), Features_module_1.FeaturesModule],
        providers: [
            SmsService_1.SmsService,
            SMS_processor_1.SmsProcessor,
            SmsIntegrationSettings_service_1.SmsIntegrationSettingsService,
            SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard,
        ],
        exports: [
            SmsService_1.SmsService,
            SmsIntegrationSettings_service_1.SmsIntegrationSettingsService,
            SmsNotificationsFeatureGuard_1.SmsNotificationsFeatureGuard,
        ],
    })
], SMSModule);
//# sourceMappingURL=SMS.module.js.map