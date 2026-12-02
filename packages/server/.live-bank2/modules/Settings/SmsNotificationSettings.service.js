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
exports.SmsNotificationSettingsService = void 0;
const common_1 = require("@nestjs/common");
const Settings_types_1 = require("./Settings.types");
const ServiceError_1 = require("../Items/ServiceError");
let SmsNotificationSettingsService = class SmsNotificationSettingsService {
    constructor(settingsStore) {
        this.settingsStore = settingsStore;
        this.notifications = [
            {
                key: 'sale-invoice-details',
                notificationLabel: 'Sale Invoice Details',
                notificationDescription: 'Sent to the customer when a sale invoice is created.',
                module: 'Sales Invoices',
                moduleFormatted: 'Invoice',
                defaultSmsMessage: 'Hi {CustomerName}, invoice {InvoiceNumber} is due on {DueDate}. Amount due: {DueAmount}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'InvoiceNumber', description: 'Invoice number' },
                    { variable: 'ReferenceNumber', description: 'Reference number' },
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'DueAmount', description: 'Due amount' },
                    { variable: 'DueDate', description: 'Due date' },
                    { variable: 'Amount', description: 'Invoice amount' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
            {
                key: 'sale-invoice-reminder',
                notificationLabel: 'Sale Invoice Reminder',
                notificationDescription: 'Sent to the customer as a payment reminder.',
                module: 'Sales Invoices',
                moduleFormatted: 'Invoice',
                defaultSmsMessage: 'Reminder: Invoice {InvoiceNumber} is due on {DueDate}. Amount: {DueAmount}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'InvoiceNumber', description: 'Invoice number' },
                    { variable: 'ReferenceNumber', description: 'Reference number' },
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'DueAmount', description: 'Due amount' },
                    { variable: 'DueDate', description: 'Due date' },
                    { variable: 'Amount', description: 'Invoice amount' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
            {
                key: 'sale-estimate-details',
                notificationLabel: 'Sale Estimate Details',
                notificationDescription: 'Sent to the customer when a sale estimate is created.',
                module: 'Sales Estimates',
                moduleFormatted: 'Estimate',
                defaultSmsMessage: 'Hi {CustomerName}, estimate {EstimateNumber} for {Amount}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'EstimateNumber', description: 'Estimate number' },
                    { variable: 'ReferenceNumber', description: 'Reference number' },
                    { variable: 'EstimateDate', description: 'Estimate date' },
                    { variable: 'ExpirationDate', description: 'Expiration date' },
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'Amount', description: 'Estimate amount' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
            {
                key: 'sale-receipt-details',
                notificationLabel: 'Sale Receipt Details',
                notificationDescription: 'Sent to the customer when a sale receipt is created.',
                module: 'Sales Receipts',
                moduleFormatted: 'Receipt',
                defaultSmsMessage: 'Hi {CustomerName}, receipt {ReceiptNumber} for {Amount}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'ReceiptNumber', description: 'Receipt number' },
                    { variable: 'ReferenceNumber', description: 'Reference number' },
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'Amount', description: 'Receipt amount' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
            {
                key: 'payment-receive-details',
                notificationLabel: 'Payment Receive Details',
                notificationDescription: 'Sent to the customer when a payment is received.',
                module: 'Payment Receives',
                moduleFormatted: 'Payment',
                defaultSmsMessage: 'Hi {CustomerName}, payment {PaymentNumber} of {Amount} received. Invoices: {InvoiceNumber}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'Amount', description: 'Payment amount' },
                    { variable: 'ReferenceNumber', description: 'Reference number' },
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'PaymentNumber', description: 'Payment number' },
                    { variable: 'InvoiceNumber', description: 'Invoice numbers' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
            {
                key: 'customer-balance',
                notificationLabel: 'Customer Balance',
                notificationDescription: 'Sent to the customer with the current balance.',
                module: 'Customers',
                moduleFormatted: 'Customer',
                defaultSmsMessage: 'Hi {CustomerName}, your balance is {Balance}. - {CompanyName}',
                allowedVariables: [
                    { variable: 'CustomerName', description: 'Customer name' },
                    { variable: 'Balance', description: 'Customer balance' },
                    { variable: 'CompanyName', description: 'Company name' },
                ],
            },
        ];
    }
    async getSmsNotifications() {
        const store = await this.settingsStore();
        return this.notifications.map((notification) => this.toResponse(store, notification));
    }
    async getSmsNotification(key) {
        const store = await this.settingsStore();
        const notification = this.findNotification(key);
        return this.toResponse(store, notification);
    }
    async editSmsNotification(key, dto) {
        const store = await this.settingsStore();
        const notification = this.findNotification(key);
        const messageText = dto.messageText ?? dto.message_text ?? dto.smsMessage ?? dto.sms_message;
        if (typeof messageText === 'string') {
            if (messageText.trim().length === 0) {
                throw new ServiceError_1.ServiceError('SMS_MESSAGE_EMPTY', 'The SMS message text must not be empty.');
            }
            this.validateSmsMessage(notification, messageText);
            store.set({
                group: 'sms-notification',
                key: `sms-message.${key}`,
                value: messageText,
            });
        }
        const isNotificationEnabled = dto.isNotificationEnabled ?? dto.is_notification_enabled;
        if (typeof isNotificationEnabled === 'boolean') {
            store.set({
                group: 'sms-notification',
                key: `sms-notification-enable.${key}`,
                value: isNotificationEnabled,
            });
        }
        await store.save();
        return this.toResponse(store, notification);
    }
    async isNotificationEnabled(key) {
        const store = await this.settingsStore();
        return store.get({ group: 'sms-notification', key: `sms-notification-enable.${key}` }, false);
    }
    async getSmsMessage(key) {
        const store = await this.settingsStore();
        const notification = this.findNotification(key);
        const stored = store.get({ group: 'sms-notification', key: `sms-message.${key}` }, notification.defaultSmsMessage);
        return this.orDefaultSmsMessage(stored, notification.defaultSmsMessage);
    }
    findNotification(key) {
        const notification = this.notifications.find((n) => n.key === key);
        if (!notification) {
            throw new ServiceError_1.ServiceError('SMS_NOTIFICATION_NOT_FOUND', `SMS notification ${key} not found.`);
        }
        return notification;
    }
    validateSmsMessage(notification, message) {
        const matches = message.match(/\{([^{}]+)\}/g) || [];
        const allowedVariables = notification.allowedVariables.map((v) => v.variable);
        const unsupported = matches
            .map((match) => match.replace(/\{|\}/g, ''))
            .filter((variable) => !allowedVariables.includes(variable));
        if (unsupported.length > 0) {
            throw new ServiceError_1.ServiceError('UNSUPPORTED_SMS_MESSAGE_VARIABLES', 'The SMS message has unsupported variables.', { unsupported_args: unsupported });
        }
    }
    toResponse(store, notification) {
        const storedSmsMessage = store.get({ group: 'sms-notification', key: `sms-message.${notification.key}` }, notification.defaultSmsMessage);
        const isEnabled = store.get({
            group: 'sms-notification',
            key: `sms-notification-enable.${notification.key}`,
        }, false);
        return {
            key: notification.key,
            notificationLabel: notification.notificationLabel,
            notificationDescription: notification.notificationDescription,
            module: notification.module,
            moduleFormatted: notification.moduleFormatted,
            defaultSmsMessage: notification.defaultSmsMessage,
            allowedVariables: notification.allowedVariables,
            smsMessage: this.orDefaultSmsMessage(storedSmsMessage, notification.defaultSmsMessage),
            isNotificationEnabled: isEnabled,
        };
    }
    orDefaultSmsMessage(stored, defaultSmsMessage) {
        return typeof stored === 'string' && stored.trim().length > 0
            ? stored
            : defaultSmsMessage;
    }
};
exports.SmsNotificationSettingsService = SmsNotificationSettingsService;
exports.SmsNotificationSettingsService = SmsNotificationSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function])
], SmsNotificationSettingsService);
//# sourceMappingURL=SmsNotificationSettings.service.js.map