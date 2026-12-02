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
exports.EditSmsNotificationBodyDto = exports.EditSmsNotificationDto = exports.SmsNotificationSettingResponseDto = exports.SmsNotificationAllowedVariableDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SmsNotificationAllowedVariableDto {
}
exports.SmsNotificationAllowedVariableDto = SmsNotificationAllowedVariableDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The template variable name without braces.',
        example: 'CustomerName',
    }),
    __metadata("design:type", String)
], SmsNotificationAllowedVariableDto.prototype, "variable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The template variable description.',
        example: 'Customer name',
    }),
    __metadata("design:type", String)
], SmsNotificationAllowedVariableDto.prototype, "description", void 0);
class SmsNotificationSettingResponseDto {
}
exports.SmsNotificationSettingResponseDto = SmsNotificationSettingResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The SMS notification key.',
        example: 'sale-invoice-details',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The notification label.',
        example: 'Sale Invoice Details',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "notificationLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The notification description.',
        example: 'Sent to the customer when a sale invoice is created.',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "notificationDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The module the notification belongs to.',
        example: 'Sales Invoices',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "module", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted module name.',
        example: 'Invoice',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "moduleFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The default SMS message template.',
        example: 'Hi {CustomerName}, invoice {InvoiceNumber} is due on {DueDate}. Amount due: {DueAmount}. - {CompanyName}',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "defaultSmsMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The variables allowed in the SMS message template.',
        type: [SmsNotificationAllowedVariableDto],
    }),
    __metadata("design:type", Array)
], SmsNotificationSettingResponseDto.prototype, "allowedVariables", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The current SMS message template.',
        example: 'Hi {CustomerName}, invoice {InvoiceNumber} is due on {DueDate}. Amount due: {DueAmount}. - {CompanyName}',
    }),
    __metadata("design:type", String)
], SmsNotificationSettingResponseDto.prototype, "smsMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the auto SMS notification is enabled.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SmsNotificationSettingResponseDto.prototype, "isNotificationEnabled", void 0);
class EditSmsNotificationDto {
}
exports.EditSmsNotificationDto = EditSmsNotificationDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The SMS message template.',
        example: 'Hi {CustomerName}, invoice {InvoiceNumber} is due. - {CompanyName}',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditSmsNotificationDto.prototype, "messageText", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Deprecated alias of `messageText`.',
        deprecated: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditSmsNotificationDto.prototype, "smsMessage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the auto SMS notification is enabled.',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditSmsNotificationDto.prototype, "isNotificationEnabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ deprecated: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditSmsNotificationDto.prototype, "message_text", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ deprecated: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditSmsNotificationDto.prototype, "sms_message", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ deprecated: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditSmsNotificationDto.prototype, "is_notification_enabled", void 0);
class EditSmsNotificationBodyDto extends EditSmsNotificationDto {
}
exports.EditSmsNotificationBodyDto = EditSmsNotificationBodyDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The SMS notification key.',
        example: 'sale-invoice-details',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditSmsNotificationBodyDto.prototype, "key", void 0);
//# sourceMappingURL=SmsNotificationSettings.dto.js.map