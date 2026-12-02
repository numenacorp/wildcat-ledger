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
exports.SaleReceiptValidators = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const SaleReceipt_1 = require("../models/SaleReceipt");
const Account_model_1 = require("../../Accounts/models/Account.model");
const ServiceError_1 = require("../../Items/ServiceError");
const accounts_1 = require("../../../constants/accounts");
let SaleReceiptValidators = class SaleReceiptValidators {
    constructor(saleReceiptModel, accountModel) {
        this.saleReceiptModel = saleReceiptModel;
        this.accountModel = accountModel;
    }
    validateReceiptExistence(receipt) {
        if (!receipt) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_RECEIPT_NOT_FOUND);
        }
    }
    validateReceiptNotClosed(receipt) {
        if (receipt.isClosed) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_RECEIPT_IS_ALREADY_CLOSED);
        }
    }
    async validateReceiptDepositAccountExistence(accountId) {
        const depositAccount = await this.accountModel()
            .query()
            .findById(accountId);
        if (!depositAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_NOT_FOUND);
        }
        if (!depositAccount.isParentType(accounts_1.ACCOUNT_PARENT_TYPE.CURRENT_ASSET)) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_NOT_CURRENT_ASSET);
        }
    }
    async validateReceiptNumberUnique(receiptNumber, notReceiptId) {
        const saleReceipt = await this.saleReceiptModel()
            .query()
            .findOne('receipt_number', receiptNumber)
            .onBuild((builder) => {
            if (notReceiptId) {
                builder.whereNot('id', notReceiptId);
            }
        });
        if (saleReceipt) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_RECEIPT_NUMBER_NOT_UNIQUE);
        }
    }
    validateReceiptNoRequire(receiptNumber) {
        if (!receiptNumber) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_RECEIPT_NO_IS_REQUIRED);
        }
    }
    async validateCustomerHasNoReceipts(customerId) {
        const receipts = await this.saleReceiptModel()
            .query()
            .where('customer_id', customerId);
        if (receipts.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_HAS_SALES_INVOICES);
        }
    }
};
exports.SaleReceiptValidators = SaleReceiptValidators;
exports.SaleReceiptValidators = SaleReceiptValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Function])
], SaleReceiptValidators);
//# sourceMappingURL=SaleReceiptValidators.service.js.map