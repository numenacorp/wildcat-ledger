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
exports.DeleteApplyVendorCreditToBillService = void 0;
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const VendorCreditsApplyBills_constants_1 = require("../VendorCreditsApplyBills.constants");
const VendorCreditAppliedBill_1 = require("../models/VendorCreditAppliedBill");
let DeleteApplyVendorCreditToBillService = class DeleteApplyVendorCreditToBillService {
    constructor(uow, eventPublisher, vendorCreditAppliedBillModel, vendorCreditModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.vendorCreditAppliedBillModel = vendorCreditAppliedBillModel;
        this.vendorCreditModel = vendorCreditModel;
    }
    async deleteApplyVendorCreditToBills(appliedCreditToBillId) {
        const oldCreditAppliedToBill = await this.vendorCreditAppliedBillModel()
            .query()
            .findById(appliedCreditToBillId);
        if (!oldCreditAppliedToBill) {
            throw new ServiceError_1.ServiceError(VendorCreditsApplyBills_constants_1.ERRORS.VENDOR_CREDIT_APPLY_TO_BILLS_NOT_FOUND);
        }
        const vendorCredit = await this.vendorCreditModel()
            .query()
            .findById(oldCreditAppliedToBill.vendorCreditId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.vendorCreditAppliedBillModel()
                .query(trx)
                .findById(appliedCreditToBillId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onApplyToInvoicesDeleted, {
                vendorCredit,
                oldCreditAppliedToBill,
                trx,
            });
        });
    }
};
exports.DeleteApplyVendorCreditToBillService = DeleteApplyVendorCreditToBillService;
exports.DeleteApplyVendorCreditToBillService = DeleteApplyVendorCreditToBillService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(VendorCreditAppliedBill_1.VendorCreditAppliedBill.name)),
    __param(3, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteApplyVendorCreditToBillService);
//# sourceMappingURL=DeleteApplyVendorCreditToBill.service.js.map