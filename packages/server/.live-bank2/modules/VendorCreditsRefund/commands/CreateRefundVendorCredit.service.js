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
exports.CreateRefundVendorCredit = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const Account_model_1 = require("../../Accounts/models/Account.model");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RefundVendorCredit_1 = require("../models/RefundVendorCredit");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
let CreateRefundVendorCredit = class CreateRefundVendorCredit {
    constructor(uow, eventPublisher, branchDTOTransform, refundVendorCreditModel, accountModel, vendorCreditModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.branchDTOTransform = branchDTOTransform;
        this.refundVendorCreditModel = refundVendorCreditModel;
        this.accountModel = accountModel;
        this.vendorCreditModel = vendorCreditModel;
        this.createRefund = async (vendorCreditId, refundVendorCreditDTO) => {
            return this.uow.withTransaction(async (trx) => {
                const { vendorCredit } = await this.validate(vendorCreditId, refundVendorCreditDTO, trx);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundCreate, {
                    vendorCreditId,
                    refundVendorCreditDTO,
                });
                const refundCreditObj = await this.transformDTOToModel(vendorCredit, refundVendorCreditDTO);
                const eventPayload = {
                    vendorCredit,
                    trx,
                    refundVendorCreditDTO,
                };
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundCreating, eventPayload);
                const refundVendorCredit = await this.refundVendorCreditModel()
                    .query(trx)
                    .insertAndFetch(refundCreditObj);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundCreated, {
                    ...eventPayload,
                    refundVendorCredit,
                });
                return refundVendorCredit;
            });
        };
        this.transformDTOToModel = async (vendorCredit, vendorCreditDTO) => {
            const initialDTO = {
                vendorCreditId: vendorCredit.id,
                ...vendorCreditDTO,
                currencyCode: vendorCredit.currencyCode,
                exchangeRate: vendorCreditDTO.exchangeRate || 1,
            };
            return this.branchDTOTransform.transformDTO(initialDTO);
        };
    }
    async validate(vendorCreditId, refundVendorCreditDTO, trx) {
        const depositAccount = await this.accountModel()
            .query(trx)
            .findById(refundVendorCreditDTO.depositAccountId)
            .throwIfNotFound();
        this.validateRefundDepositAccountType(depositAccount);
        const vendorCredit = await this.vendorCreditModel()
            .query(trx)
            .findById(vendorCreditId)
            .forUpdate()
            .throwIfNotFound();
        this.validateVendorCreditRemainingCredit(vendorCredit, refundVendorCreditDTO.amount);
        return { vendorCredit };
    }
    validateRefundDepositAccountType(account) {
        const supportedTypes = ['bank', 'cash', 'fixed-asset'];
        if (supportedTypes.indexOf(account.accountType) === -1) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_INVALID_TYPE);
        }
    }
    validateVendorCreditRemainingCredit(vendorCredit, amount) {
        if (vendorCredit.creditsRemaining < amount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_HAS_NO_CREDITS_REMAINING);
        }
    }
};
exports.CreateRefundVendorCredit = CreateRefundVendorCredit;
exports.CreateRefundVendorCredit = CreateRefundVendorCredit = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __param(4, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(5, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer, Function, Function, Function])
], CreateRefundVendorCredit);
//# sourceMappingURL=CreateRefundVendorCredit.service.js.map