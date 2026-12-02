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
exports.DeleteVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const constants_1 = require("../constants");
const VendorCredit_1 = require("../models/VendorCredit");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const VendorCreditAppliedBill_1 = require("../../VendorCreditsApplyBills/models/VendorCreditAppliedBill");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const RefundVendorCredit_1 = require("../../VendorCreditsRefund/models/RefundVendorCredit");
const events_1 = require("../../../common/events/events");
let DeleteVendorCreditService = class DeleteVendorCreditService {
    constructor(eventPublisher, uow, itemEntryModel, vendorCreditModel, refundVendorCreditModel, vendorCreditAppliedBillModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.itemEntryModel = itemEntryModel;
        this.vendorCreditModel = vendorCreditModel;
        this.refundVendorCreditModel = refundVendorCreditModel;
        this.vendorCreditAppliedBillModel = vendorCreditAppliedBillModel;
        this.deleteVendorCredit = async (vendorCreditId, trx) => {
            return this.uow.withTransaction(async (trx) => {
                const oldVendorCredit = await this.validate(vendorCreditId, trx);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onDeleting, {
                    oldVendorCredit,
                    trx,
                });
                await this.itemEntryModel()
                    .query(trx)
                    .where('reference_id', vendorCreditId)
                    .where('reference_type', 'VendorCredit')
                    .delete();
                await this.vendorCreditModel()
                    .query(trx)
                    .findById(vendorCreditId)
                    .delete();
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onDeleted, {
                    vendorCreditId,
                    oldVendorCredit,
                    trx,
                });
            }, trx);
        };
        this.validate = async (vendorCreditId, trx) => {
            const oldVendorCredit = await this.vendorCreditModel()
                .query(trx)
                .findById(vendorCreditId)
                .forUpdate()
                .throwIfNotFound();
            await this.validateVendorCreditHasNoRefundTransactions(vendorCreditId, trx);
            await this.validateVendorCreditHasNoApplyBillsTransactions(vendorCreditId, trx);
            return oldVendorCredit;
        };
        this.validateVendorCreditHasNoRefundTransactions = async (vendorCreditId, trx) => {
            const refundCredits = await this.refundVendorCreditModel()
                .query(trx)
                .where('vendorCreditId', vendorCreditId);
            if (refundCredits.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_HAS_REFUND_TRANSACTIONS);
            }
        };
        this.validateVendorCreditHasNoApplyBillsTransactions = async (vendorCreditId, trx) => {
            const appliedTransactions = await this.vendorCreditAppliedBillModel()
                .query(trx)
                .where('vendorCreditId', vendorCreditId);
            if (appliedTransactions.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_HAS_APPLIED_BILLS);
            }
        };
    }
};
exports.DeleteVendorCreditService = DeleteVendorCreditService;
exports.DeleteVendorCreditService = DeleteVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __param(3, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __param(4, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __param(5, (0, common_1.Inject)(VendorCreditAppliedBill_1.VendorCreditAppliedBill.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function, Function, Function])
], DeleteVendorCreditService);
//# sourceMappingURL=DeleteVendorCredit.service.js.map