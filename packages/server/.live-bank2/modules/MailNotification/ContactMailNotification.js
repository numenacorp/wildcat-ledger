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
exports.ContactMailNotification = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const MailTenancy_service_1 = require("../MailTenancy/MailTenancy.service");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const Customer_1 = require("../Customers/models/Customer");
const format_message_1 = require("../../utils/format-message");
let ContactMailNotification = class ContactMailNotification {
    constructor(mailTenancy, tenantContext, customerModel) {
        this.mailTenancy = mailTenancy;
        this.tenantContext = tenantContext;
        this.customerModel = customerModel;
    }
    async getDefaultMailOptions(customerId) {
        const customer = await this.customerModel()
            .query()
            .findById(customerId)
            .throwIfNotFound();
        const toOptions = customer.contactAddresses;
        const fromOptions = await this.mailTenancy.senders();
        const toAddress = toOptions.find((a) => a.primary);
        const fromAddress = fromOptions.find((a) => a.primary);
        const to = toAddress?.mail ? (0, lodash_1.castArray)(toAddress?.mail) : [];
        const from = fromAddress?.mail ? (0, lodash_1.castArray)(fromAddress?.mail) : [];
        return { to, from, toOptions, fromOptions };
    }
    async formatMailOptions(mailOptions, formatterArgs) {
        const commonFormatArgs = await this.getCommonFormatArgs();
        const formatArgs = {
            ...commonFormatArgs,
            ...formatterArgs,
        };
        const subjectFormatted = (0, format_message_1.formatMessage)(mailOptions?.subject, formatArgs);
        const messageFormatted = (0, format_message_1.formatMessage)(mailOptions?.message, formatArgs);
        return {
            ...mailOptions,
            subject: subjectFormatted,
            message: messageFormatted,
        };
    }
    async getCommonFormatArgs() {
        const tenantMetadata = await this.tenantContext.getTenantMetadata();
        return {
            ['Company Name']: tenantMetadata.name,
        };
    }
};
exports.ContactMailNotification = ContactMailNotification;
exports.ContactMailNotification = ContactMailNotification = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [MailTenancy_service_1.MailTenancy,
        TenancyContext_service_1.TenancyContext, Function])
], ContactMailNotification);
//# sourceMappingURL=ContactMailNotification.js.map