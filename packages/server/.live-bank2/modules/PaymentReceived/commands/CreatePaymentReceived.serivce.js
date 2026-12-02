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
exports.CreatePaymentReceivedService = void 0;
const PaymentReceivedValidators_service_1 = require("./PaymentReceivedValidators.service");
const PaymentReceivedDTOTransformer_1 = require("./PaymentReceivedDTOTransformer");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const PaymentReceived_1 = require("../models/PaymentReceived");
const events_1 = require("../../../common/events/events");
const Customer_1 = require("../../Customers/models/Customer");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const common_1 = require("@nestjs/common");
let CreatePaymentReceivedService = class CreatePaymentReceivedService {
    constructor(validators, eventPublisher, uow, transformer, tenancyContext, paymentReceived, customer) {
        this.validators = validators;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.transformer = transformer;
        this.tenancyContext = tenancyContext;
        this.paymentReceived = paymentReceived;
        this.customer = customer;
        this.transformCreateDTOToModel = async (customer, paymentReceiveDTO) => {
            return this.transformer.transformPaymentReceiveDTOToModel(customer, paymentReceiveDTO);
        };
    }
    async createPaymentReceived(paymentReceiveDTO, trx) {
        const tenant = await this.tenancyContext.getTenant(true);
        return this.uow.withTransaction(async (trx) => {
            const { paymentReceiveObj } = await this.validate(paymentReceiveDTO, tenant?.metadata.baseCurrency, trx);
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onCreating, {
                trx,
                paymentReceiveDTO,
            });
            const paymentReceive = await this.paymentReceived()
                .query(trx)
                .insertGraphAndFetch({
                ...paymentReceiveObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onCreated, {
                paymentReceive,
                paymentReceiveId: paymentReceive.id,
                paymentReceiveDTO,
                trx,
            });
            return paymentReceive;
        }, trx);
    }
    async validate(paymentReceiveDTO, baseCurrency, trx) {
        const paymentCustomer = await this.customer()
            .query(trx)
            .findById(paymentReceiveDTO.customerId)
            .throwIfNotFound();
        const paymentReceiveObj = await this.transformCreateDTOToModel(paymentCustomer, paymentReceiveDTO);
        await this.validators.validatePaymentReceiveNoExistance(paymentReceiveObj.paymentReceiveNo);
        const depositAccount = await this.validators.getDepositAccountOrThrowError(paymentReceiveDTO.depositAccountId);
        this.validators.validatePaymentAccountCurrency(depositAccount.currencyCode, paymentCustomer.currencyCode, baseCurrency);
        await this.validators.validateInvoicesIDsExistance(paymentReceiveDTO.customerId, paymentReceiveDTO.entries, trx);
        await this.validators.validateInvoicesPaymentsAmount(paymentReceiveDTO.entries, [], trx);
        return { paymentReceiveObj };
    }
};
exports.CreatePaymentReceivedService = CreatePaymentReceivedService;
exports.CreatePaymentReceivedService = CreatePaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [PaymentReceivedValidators_service_1.PaymentReceivedValidators,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        PaymentReceivedDTOTransformer_1.PaymentReceiveDTOTransformer,
        TenancyContext_service_1.TenancyContext, Function, Function])
], CreatePaymentReceivedService);
//# sourceMappingURL=CreatePaymentReceived.serivce.js.map