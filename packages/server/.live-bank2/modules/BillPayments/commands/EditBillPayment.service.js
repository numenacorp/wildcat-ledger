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
exports.EditBillPayment = void 0;
const common_1 = require("@nestjs/common");
const BillPaymentValidators_service_1 = require("./BillPaymentValidators.service");
const BillPayment_1 = require("../models/BillPayment");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CommandBillPaymentDTOTransformer_service_1 = require("./CommandBillPaymentDTOTransformer.service");
const Vendor_1 = require("../../Vendors/models/Vendor");
const events_1 = require("../../../common/events/events");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let EditBillPayment = class EditBillPayment {
    constructor(validators, eventPublisher, uow, transformer, tenancyContext, billPaymentModel, vendorModel) {
        this.validators = validators;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.transformer = transformer;
        this.tenancyContext = tenancyContext;
        this.billPaymentModel = billPaymentModel;
        this.vendorModel = vendorModel;
    }
    async editBillPayment(billPaymentId, billPaymentDTO) {
        const tenantMeta = await this.tenancyContext.getTenant(true);
        return this.uow.withTransaction(async (trx) => {
            const { oldBillPayment, billPaymentObj } = await this.validate(billPaymentId, billPaymentDTO, tenantMeta.metadata.baseCurrency, trx);
            await this.eventPublisher.emitAsync(events_1.events.billPayment.onEditing, {
                oldBillPayment,
                billPaymentDTO,
                trx,
            });
            await this.billPaymentModel()
                .query(trx)
                .upsertGraph({
                id: billPaymentId,
                ...billPaymentObj,
            });
            const billPayment = await this.billPaymentModel()
                .query(trx)
                .withGraphFetched('entries')
                .findById(billPaymentId)
                .throwIfNotFound();
            await this.eventPublisher.emitAsync(events_1.events.billPayment.onEdited, {
                billPaymentId,
                billPayment,
                oldBillPayment,
                billPaymentDTO,
                trx,
            });
            return billPayment;
        });
    }
    async validate(billPaymentId, billPaymentDTO, baseCurrency, trx) {
        const oldBillPayment = await this.billPaymentModel()
            .query(trx)
            .findById(billPaymentId)
            .withGraphFetched('entries')
            .forUpdate()
            .throwIfNotFound();
        const vendor = await this.vendorModel()
            .query(trx)
            .findById(billPaymentDTO.vendorId)
            .throwIfNotFound();
        const billPaymentObj = await this.transformer.transformDTOToModel(billPaymentDTO, vendor, oldBillPayment);
        this.validators.validateVendorNotModified(billPaymentDTO, oldBillPayment);
        const paymentAccount = await this.validators.getPaymentAccountOrThrowError(billPaymentObj.paymentAccountId);
        await this.validators.validateEntriesIdsExistance(billPaymentId, billPaymentObj.entries);
        if (billPaymentObj.paymentNumber) {
            await this.validators.validatePaymentNumber(billPaymentObj.paymentNumber, billPaymentId);
        }
        this.validators.validateWithdrawalAccountCurrency(paymentAccount.currencyCode, vendor.currencyCode, baseCurrency);
        await this.validators.validateBillsExistance(billPaymentObj.entries, billPaymentDTO.vendorId, trx);
        await this.validators.validateBillsDueAmount(billPaymentObj.entries, oldBillPayment.entries, trx);
        return { oldBillPayment, billPaymentObj };
    }
};
exports.EditBillPayment = EditBillPayment;
exports.EditBillPayment = EditBillPayment = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __param(6, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [BillPaymentValidators_service_1.BillPaymentValidators,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandBillPaymentDTOTransformer_service_1.CommandBillPaymentDTOTransformer,
        TenancyContext_service_1.TenancyContext, Function, Function])
], EditBillPayment);
//# sourceMappingURL=EditBillPayment.service.js.map