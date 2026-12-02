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
exports.ApplyVendorCreditToBillsService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const VendorCreditsApplyBills_constants_1 = require("../VendorCreditsApplyBills.constants");
const VendorCreditAppliedBill_1 = require("../models/VendorCreditAppliedBill");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const BillPaymentValidators_service_1 = require("../../BillPayments/commands/BillPaymentValidators.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
const VendorCreditDTOTransform_service_1 = require("../../VendorCredit/commands/VendorCreditDTOTransform.service");
let ApplyVendorCreditToBillsService = class ApplyVendorCreditToBillsService {
    constructor(uow, eventPublisher, billPaymentValidators, vendorCreditDTOTransform, vendorCreditAppliedBillModel, vendorCreditModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.billPaymentValidators = billPaymentValidators;
        this.vendorCreditDTOTransform = vendorCreditDTOTransform;
        this.vendorCreditAppliedBillModel = vendorCreditAppliedBillModel;
        this.vendorCreditModel = vendorCreditModel;
        this.applyVendorCreditToBills = async (vendorCreditId, applyCreditToBillsDTO) => {
            return this.uow.withTransaction(async (trx) => {
                const { vendorCredit, vendorCreditAppliedModel } = await this.validate(vendorCreditId, applyCreditToBillsDTO, trx);
                const vendorCreditAppliedBills = await this.vendorCreditAppliedBillModel()
                    .query(trx)
                    .insertGraph(vendorCreditAppliedModel.entries);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onApplyToInvoicesCreated, {
                    trx,
                    vendorCredit,
                    vendorCreditAppliedBills,
                });
            });
        };
        this.transformApplyDTOToModel = (applyDTO, vendorCredit) => {
            const entries = applyDTO.entries.map((entry) => ({
                billId: entry.billId,
                amount: entry.amount,
                vendorCreditId: vendorCredit.id,
            }));
            const amount = (0, lodash_1.sumBy)(applyDTO.entries, 'amount');
            return {
                amount,
                entries,
            };
        };
        this.validateBillsRemainingAmount = (bills, amount) => {
            const invalidBills = bills.filter((bill) => bill.dueAmount < amount);
            if (invalidBills.length > 0) {
                throw new ServiceError_1.ServiceError(VendorCreditsApplyBills_constants_1.ERRORS.BILLS_HAS_NO_REMAINING_AMOUNT);
            }
        };
    }
    async validate(vendorCreditId, applyCreditToBillsDTO, trx) {
        const vendorCredit = await this.vendorCreditModel()
            .query(trx)
            .findById(vendorCreditId)
            .forUpdate()
            .throwIfNotFound();
        const vendorCreditAppliedModel = this.transformApplyDTOToModel(applyCreditToBillsDTO, vendorCredit);
        const appliedBills = await this.billPaymentValidators.validateBillsExistance(vendorCreditAppliedModel.entries, vendorCredit.vendorId, trx);
        this.validateBillsRemainingAmount(appliedBills, vendorCreditAppliedModel.amount);
        this.vendorCreditDTOTransform.validateCreditRemainingAmount(vendorCredit, vendorCreditAppliedModel.amount);
        return { vendorCredit, vendorCreditAppliedModel };
    }
};
exports.ApplyVendorCreditToBillsService = ApplyVendorCreditToBillsService;
exports.ApplyVendorCreditToBillsService = ApplyVendorCreditToBillsService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(VendorCreditAppliedBill_1.VendorCreditAppliedBill.name)),
    __param(5, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BillPaymentValidators_service_1.BillPaymentValidators,
        VendorCreditDTOTransform_service_1.VendorCreditDTOTransformService, Function, Function])
], ApplyVendorCreditToBillsService);
//# sourceMappingURL=ApplyVendorCreditToBills.service.js.map