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
exports.BillPaymentValidators = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const Bill_1 = require("../../Bills/models/Bill");
const BillPayment_1 = require("../models/BillPayment");
const BillPaymentEntry_1 = require("../models/BillPaymentEntry");
const ServiceError_1 = require("../../Items/ServiceError");
const accounts_1 = require("../../../constants/accounts");
const Account_model_1 = require("../../Accounts/models/Account.model");
let BillPaymentValidators = class BillPaymentValidators {
    constructor(billModel, billPaymentModel, billPaymentEntryModel, accountModel) {
        this.billModel = billModel;
        this.billPaymentModel = billPaymentModel;
        this.billPaymentEntryModel = billPaymentEntryModel;
        this.accountModel = accountModel;
        this.validateWithdrawalAccountCurrency = (paymentAccountCurrency, customerCurrency, baseCurrency) => {
            if (paymentAccountCurrency !== customerCurrency &&
                paymentAccountCurrency !== baseCurrency) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WITHDRAWAL_ACCOUNT_CURRENCY_INVALID);
            }
        };
    }
    async getPaymentMadeOrThrowError(paymentMadeId) {
        const billPayment = await this.billPaymentModel()
            .query()
            .withGraphFetched('entries')
            .findById(paymentMadeId);
        if (!billPayment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_MADE_NOT_FOUND);
        }
        return billPayment;
    }
    async getPaymentAccountOrThrowError(paymentAccountId) {
        const paymentAccount = await this.accountModel()
            .query()
            .findById(paymentAccountId);
        if (!paymentAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_ACCOUNT_NOT_FOUND);
        }
        if (!paymentAccount.isAccountType([
            accounts_1.ACCOUNT_TYPE.BANK,
            accounts_1.ACCOUNT_TYPE.CASH,
            accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_ASSET,
        ])) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_ACCOUNT_NOT_CURRENT_ASSET_TYPE);
        }
        return paymentAccount;
    }
    async validatePaymentNumber(paymentMadeNumber, notPaymentMadeId) {
        const foundBillPayment = await this.billPaymentModel()
            .query()
            .onBuild((builder) => {
            builder.findOne('payment_number', paymentMadeNumber);
            if (notPaymentMadeId) {
                builder.whereNot('id', notPaymentMadeId);
            }
        });
        if (foundBillPayment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.BILL_PAYMENT_NUMBER_NOT_UNQIUE);
        }
        return foundBillPayment;
    }
    async validateBillsExistance(billPaymentEntries, vendorId, trx) {
        const entriesBillsIds = billPaymentEntries.map((e) => e.billId);
        const storedBillsQuery = this.billModel()
            .query(trx)
            .whereIn('id', entriesBillsIds)
            .where('vendor_id', vendorId);
        if (trx) {
            storedBillsQuery.forUpdate();
        }
        const storedBills = await storedBillsQuery;
        const storedBillsIds = storedBills.map((t) => t.id);
        const notFoundBillsIds = (0, lodash_1.difference)(entriesBillsIds, storedBillsIds);
        if (notFoundBillsIds.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.BILL_ENTRIES_IDS_NOT_FOUND);
        }
        const notOpenedBills = storedBills.filter((bill) => !bill.openedAt);
        if (notOpenedBills.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.BILLS_NOT_OPENED_YET, null, {
                notOpenedBills,
            });
        }
        return storedBills;
    }
    async validateBillsDueAmount(billPaymentEntries, oldPaymentEntries = [], trx) {
        const billsIds = billPaymentEntries.map((entry) => entry.billId);
        const storedBillsQuery = this.billModel()
            .query(trx)
            .whereIn('id', billsIds);
        if (trx) {
            storedBillsQuery.forUpdate();
        }
        const storedBills = await storedBillsQuery;
        const storedBillsMap = new Map(storedBills.map((bill) => {
            const oldEntries = oldPaymentEntries.filter((entry) => entry.billId === bill.id);
            const oldPaymentAmount = (0, lodash_1.sumBy)(oldEntries, 'paymentAmount') || 0;
            return [
                bill.id,
                { ...bill, dueAmount: bill.dueAmount + oldPaymentAmount },
            ];
        }));
        const hasWrongPaymentAmount = [];
        billPaymentEntries.forEach((entry, index) => {
            const entryBill = storedBillsMap.get(entry.billId);
            const { dueAmount } = entryBill;
            if (dueAmount < entry.paymentAmount) {
                hasWrongPaymentAmount.push({ index, due_amount: dueAmount });
            }
        });
        if (hasWrongPaymentAmount.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALID_BILL_PAYMENT_AMOUNT);
        }
    }
    async validateEntriesIdsExistance(billPaymentId, billPaymentEntries) {
        const entriesIds = billPaymentEntries
            .filter((entry) => entry.id)
            .map((entry) => entry.id);
        const storedEntries = await this.billPaymentEntryModel()
            .query()
            .where('bill_payment_id', billPaymentId);
        const storedEntriesIds = storedEntries.map((entry) => entry.id);
        const notFoundEntriesIds = (0, lodash_1.difference)(entriesIds, storedEntriesIds);
        if (notFoundEntriesIds.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.BILL_PAYMENT_ENTRIES_NOT_FOUND);
        }
    }
    validateVendorNotModified(billPaymentDTO, oldBillPayment) {
        if (billPaymentDTO.vendorId !== oldBillPayment.vendorId) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_NUMBER_SHOULD_NOT_MODIFY);
        }
    }
    async validateVendorHasNoPayments(vendorId) {
        const payments = await this.billPaymentModel()
            .query()
            .where('vendor_id', vendorId);
        if (payments.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_HAS_PAYMENTS);
        }
    }
};
exports.BillPaymentValidators = BillPaymentValidators;
exports.BillPaymentValidators = BillPaymentValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(1, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __param(2, (0, common_1.Inject)(BillPaymentEntry_1.BillPaymentEntry.name)),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Function, Function, Function])
], BillPaymentValidators);
//# sourceMappingURL=BillPaymentValidators.service.js.map