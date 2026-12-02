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
exports.SmsService = void 0;
const common_1 = require("@nestjs/common");
const twilio_1 = require("twilio");
const libphonenumber_js_1 = require("libphonenumber-js");
const ServiceError_1 = require("../Items/ServiceError");
const SmsIntegrationSettings_service_1 = require("./SmsIntegrationSettings.service");
let SmsService = class SmsService {
    constructor(smsIntegrationSettings) {
        this.smsIntegrationSettings = smsIntegrationSettings;
    }
    async send(to, body) {
        const credentials = await this.smsIntegrationSettings.getCredentials();
        if (!credentials) {
            throw new ServiceError_1.ServiceError('TWILIO_CREDENTIALS_NOT_CONFIGURED', 'Twilio credentials are not configured.');
        }
        const phoneNumber = (0, libphonenumber_js_1.parsePhoneNumberFromString)(to);
        if (!phoneNumber || !phoneNumber.isValid()) {
            throw new ServiceError_1.ServiceError('CUSTOMER_SMS_NOTIFY_PHONE_INVALID', 'The personal phone number is invalid.');
        }
        const client = new twilio_1.Twilio(credentials.accountSid, credentials.authToken);
        await client.messages.create({
            from: credentials.fromNumber,
            to: phoneNumber.format('E.164'),
            body,
        });
    }
};
exports.SmsService = SmsService;
exports.SmsService = SmsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SmsIntegrationSettings_service_1.SmsIntegrationSettingsService])
], SmsService);
//# sourceMappingURL=SmsService.js.map