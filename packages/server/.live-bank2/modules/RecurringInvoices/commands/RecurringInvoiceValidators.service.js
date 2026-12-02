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
exports.RecurringInvoiceValidators = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const ServiceError_1 = require("../../Items/ServiceError");
const AutoIncrementOrders_service_1 = require("../../AutoIncrementOrders/AutoIncrementOrders.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
let RecurringInvoiceValidators = class RecurringInvoiceValidators {
    constructor(autoIncrementOrders) {
        this.autoIncrementOrders = autoIncrementOrders;
    }
    validateDateRange(startDate, endDate) {
        if (!startDate) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_START_DATE_REQUIRED);
        }
        if (endDate && moment(endDate).isBefore(moment(startDate), 'day')) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_END_DATE_INVALID);
        }
    }
    validateProfileName(profileName) {
        if (!profileName || !profileName.trim()) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_PROFILE_NAME_REQUIRED);
        }
    }
    async validateInvoiceAutoIncrement() {
        const isAutoIncrement = await this.autoIncrementOrders.autoIncrementEnabled('sales_invoices');
        if (!isAutoIncrement) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_AUTO_INCREMENT_REQUIRED, 'Recurring invoices require auto-increment invoice numbers. Enable auto-increment in the invoice settings first.');
        }
    }
    validateCustomerEmail(customer, deliveryMode) {
        if (deliveryMode === RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Email &&
            !customer.email?.trim()) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_CUSTOMER_EMAIL_REQUIRED);
        }
    }
    validateCanPause(recurringInvoice) {
        if (recurringInvoice.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Completed) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_ALREADY_COMPLETED);
        }
        if (recurringInvoice.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Paused) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_ALREADY_PAUSED);
        }
    }
    validateCanResume(recurringInvoice) {
        if (recurringInvoice.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Completed) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_ALREADY_COMPLETED);
        }
        if (recurringInvoice.status !== RecurringInvoice_types_1.RecurringInvoiceStatus.Paused) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_NOT_PAUSED);
        }
    }
    formatDate(date) {
        return moment(date).format(recurrence_1.RECURRENCE_DATE_FORMAT);
    }
};
exports.RecurringInvoiceValidators = RecurringInvoiceValidators;
exports.RecurringInvoiceValidators = RecurringInvoiceValidators = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AutoIncrementOrders_service_1.AutoIncrementOrdersService])
], RecurringInvoiceValidators);
//# sourceMappingURL=RecurringInvoiceValidators.service.js.map