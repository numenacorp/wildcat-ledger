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
exports.CreateBillPaymentService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const BillPaymentValidators_service_1 = require("./BillPaymentValidators.service");
const CommandBillPaymentDTOTransformer_service_1 = require("./CommandBillPaymentDTOTransformer.service");
const events_1 = require("../../../common/events/events");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const BillPayment_1 = require("../models/BillPayment");
const Vendor_1 = require("../../Vendors/models/Vendor");
let CreateBillPaymentService = class CreateBillPaymentService {
    constructor(uow, eventPublisher, validators, commandTransformerDTO, tenancyContext, vendorModel, billPaymentModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validators = validators;
        this.commandTransformerDTO = commandTransformerDTO;
        this.tenancyContext = tenancyContext;
        this.vendorModel = vendorModel;
        this.billPaymentModel = billPaymentModel;
    }
    async createBillPayment(billPaymentDTO, trx) {
        const tenantMeta = await this.tenancyContext.getTenant(true);
        return this.uow.withTransaction(async (trx) => {
            const { billPaymentObj } = await this.validate(billPaymentDTO, tenantMeta.metadata.baseCurrency, trx);
            await this.eventPublisher.emitAsync(events_1.events.billPayment.onCreating, {
                billPaymentDTO,
                trx,
            });
            const insertedBillPayment = await this.billPaymentModel()
                .query(trx)
                .insertGraphAndFetch({
                ...billPaymentObj,
            });
            const billPayment = await this.billPaymentModel()
                .query(trx)
                .withGraphFetched('entries')
                .findById(insertedBillPayment.id)
                .throwIfNotFound();
            await this.eventPublisher.emitAsync(events_1.events.billPayment.onCreated, {
                billPayment,
                billPaymentId: billPayment.id,
                billPaymentDTO,
                trx,
            });
            return billPayment;
        }, trx);
    }
    async validate(billPaymentDTO, baseCurrency, trx) {
        const vendor = await this.vendorModel()
            .query(trx)
            .findById(billPaymentDTO.vendorId)
            .throwIfNotFound();
        const billPaymentObj = await this.commandTransformerDTO.transformDTOToModel(billPaymentDTO, vendor);
        const paymentAccount = await this.validators.getPaymentAccountOrThrowError(billPaymentObj.paymentAccountId);
        if (billPaymentObj.paymentNumber) {
            await this.validators.validatePaymentNumber(billPaymentObj.paymentNumber);
        }
        this.validators.validateWithdrawalAccountCurrency(paymentAccount.currencyCode, vendor.currencyCode, baseCurrency);
        await this.validators.validateBillsExistance(billPaymentObj.entries, billPaymentDTO.vendorId, trx);
        await this.validators.validateBillsDueAmount(billPaymentObj.entries, [], trx);
        return { billPaymentObj };
    }
};
exports.CreateBillPaymentService = CreateBillPaymentService;
exports.CreateBillPaymentService = CreateBillPaymentService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __param(6, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BillPaymentValidators_service_1.BillPaymentValidators,
        CommandBillPaymentDTOTransformer_service_1.CommandBillPaymentDTOTransformer,
        TenancyContext_service_1.TenancyContext, Function, Function])
], CreateBillPaymentService);
//# sourceMappingURL=CreateBillPayment.service.js.map