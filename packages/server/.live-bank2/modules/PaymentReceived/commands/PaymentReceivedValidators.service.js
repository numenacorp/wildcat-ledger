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
exports.PaymentReceivedValidators = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const PaymentReceived_1 = require("../models/PaymentReceived");
const PaymentReceivedEntry_1 = require("../models/PaymentReceivedEntry");
const Account_model_1 = require("../../Accounts/models/Account.model");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const ServiceError_1 = require("../../Items/ServiceError");
const accounts_1 = require("../../../constants/accounts");
let PaymentReceivedValidators = class PaymentReceivedValidators {
    constructor(paymentReceiveModel, paymentReceiveEntryModel, saleInvoiceModel, accountModel) {
        this.paymentReceiveModel = paymentReceiveModel;
        this.paymentReceiveEntryModel = paymentReceiveEntryModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.accountModel = accountModel;
        this.validatePaymentAccountCurrency = (paymentAccountCurrency, customerCurrency, baseCurrency) => {
            if (paymentAccountCurrency !== customerCurrency &&
                paymentAccountCurrency !== baseCurrency) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_ACCOUNT_CURRENCY_INVALID);
            }
        };
    }
    validatePaymentExistance(payment) {
        if (!payment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NOT_EXISTS);
        }
    }
    async validatePaymentReceiveNoExistance(paymentReceiveNo, notPaymentReceiveId) {
        const paymentReceive = await this.paymentReceiveModel()
            .query()
            .findOne('payment_receive_no', paymentReceiveNo)
            .onBuild((builder) => {
            if (notPaymentReceiveId) {
                builder.whereNot('id', notPaymentReceiveId);
            }
        });
        if (paymentReceive) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NO_EXISTS);
        }
    }
    async validateInvoicesIDsExistance(customerId, paymentReceiveEntries, trx) {
        const invoicesIds = paymentReceiveEntries
            .map((e) => e.invoiceId)
            .filter((id) => id !== undefined && id !== null);
        if (invoicesIds.length === 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICES_IDS_NOT_FOUND);
        }
        const storedInvoicesQuery = this.saleInvoiceModel()
            .query(trx)
            .whereIn('id', invoicesIds)
            .where('customer_id', customerId);
        if (trx) {
            storedInvoicesQuery.forUpdate();
        }
        const storedInvoices = await storedInvoicesQuery;
        const storedInvoicesIds = storedInvoices.map((invoice) => invoice.id);
        const notFoundInvoicesIDs = (0, lodash_1.difference)(invoicesIds, storedInvoicesIds);
        if (notFoundInvoicesIDs.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICES_IDS_NOT_FOUND);
        }
        const notDeliveredInvoices = storedInvoices.filter((invoice) => !invoice.isDelivered);
        if (notDeliveredInvoices.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICES_NOT_DELIVERED_YET, null, {
                notDeliveredInvoices,
            });
        }
        return storedInvoices;
    }
    async validateInvoicesPaymentsAmount(paymentReceiveEntries, oldPaymentEntries = [], trx) {
        const invoicesIds = paymentReceiveEntries.map((e) => e.invoiceId);
        const storedInvoicesQuery = this.saleInvoiceModel()
            .query(trx)
            .whereIn('id', invoicesIds);
        if (trx) {
            storedInvoicesQuery.forUpdate();
        }
        const storedInvoices = await storedInvoicesQuery;
        const storedInvoicesMap = new Map(storedInvoices.map((invoice) => {
            const oldEntries = oldPaymentEntries.filter((entry) => entry.invoiceId);
            const oldPaymentAmount = (0, lodash_1.sumBy)(oldEntries, 'paymentAmount') || 0;
            return [
                invoice.id,
                { ...invoice, dueAmount: invoice.dueAmount + oldPaymentAmount },
            ];
        }));
        const hasWrongPaymentAmount = [];
        paymentReceiveEntries.forEach((entry, index) => {
            const entryInvoice = storedInvoicesMap.get(entry.invoiceId);
            const { dueAmount } = entryInvoice;
            if (dueAmount < entry.paymentAmount) {
                hasWrongPaymentAmount.push({ index, due_amount: dueAmount });
            }
        });
        if (hasWrongPaymentAmount.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_PAYMENT_AMOUNT);
        }
    }
    validatePaymentReceiveNoRequire(paymentReceiveObj) {
        if (!paymentReceiveObj.paymentReceiveNo) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NO_IS_REQUIRED);
        }
    }
    async validateEntriesIdsExistance(paymentReceiveId, paymentReceiveEntries) {
        const entriesIds = paymentReceiveEntries
            .filter((entry) => entry.id)
            .map((entry) => entry.id);
        const storedEntries = await this.paymentReceiveEntryModel()
            .query()
            .where('payment_receive_id', paymentReceiveId);
        const storedEntriesIds = storedEntries.map((entry) => entry.id);
        const notFoundEntriesIds = (0, lodash_1.difference)(entriesIds, storedEntriesIds);
        if (notFoundEntriesIds.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ENTRIES_IDS_NOT_EXISTS);
        }
    }
    validatePaymentNoRequire(paymentReceiveNo) {
        if (!paymentReceiveNo) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NO_REQUIRED);
        }
    }
    validateCustomerNotModified(paymentReceiveDTO, oldPaymentReceive) {
        if (paymentReceiveDTO.customerId !== oldPaymentReceive.customerId) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_CUSTOMER_SHOULD_NOT_UPDATE);
        }
    }
    async getPaymentReceiveOrThrowError(paymentReceiveId) {
        const paymentReceive = await this.paymentReceiveModel()
            .query()
            .withGraphFetched('entries')
            .findById(paymentReceiveId);
        if (!paymentReceive) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NOT_EXISTS);
        }
        return paymentReceive;
    }
    async getDepositAccountOrThrowError(depositAccountId) {
        const depositAccount = await this.accountModel()
            .query()
            .findById(depositAccountId);
        if (!depositAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_NOT_FOUND);
        }
        if (!depositAccount.isAccountType([
            accounts_1.ACCOUNT_TYPE.CASH,
            accounts_1.ACCOUNT_TYPE.BANK,
            accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_ASSET,
        ])) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_INVALID_TYPE);
        }
        return depositAccount;
    }
    async validateCustomerHasNoPayments(customerId) {
        const paymentReceives = await this.paymentReceiveModel()
            .query()
            .where('customer_id', customerId);
        if (paymentReceives.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_HAS_PAYMENT_RECEIVES);
        }
    }
};
exports.PaymentReceivedValidators = PaymentReceivedValidators;
exports.PaymentReceivedValidators = PaymentReceivedValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(1, (0, common_1.Inject)(PaymentReceivedEntry_1.PaymentReceivedEntry.name)),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Function, Function, Function])
], PaymentReceivedValidators);
//# sourceMappingURL=PaymentReceivedValidators.service.js.map