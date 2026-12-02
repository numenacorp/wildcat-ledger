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
exports.EditPaymentReceivedService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const PaymentReceivedDTOTransformer_1 = require("./PaymentReceivedDTOTransformer");
const PaymentReceivedValidators_service_1 = require("./PaymentReceivedValidators.service");
const PaymentReceived_1 = require("../models/PaymentReceived");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const Customer_1 = require("../../Customers/models/Customer");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let EditPaymentReceivedService = class EditPaymentReceivedService {
    constructor(transformer, validators, eventPublisher, uow, tenancyContext, paymentReceiveModel, customerModel) {
        this.transformer = transformer;
        this.validators = validators;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.tenancyContext = tenancyContext;
        this.paymentReceiveModel = paymentReceiveModel;
        this.customerModel = customerModel;
        this.transformEditDTOToModel = async (customer, paymentReceiveDTO, oldPaymentReceive) => {
            return this.transformer.transformPaymentReceiveDTOToModel(customer, paymentReceiveDTO, oldPaymentReceive);
        };
    }
    async editPaymentReceive(paymentReceiveId, paymentReceiveDTO) {
        const tenant = await this.tenancyContext.getTenant(true);
        return this.uow.withTransaction(async (trx) => {
            const { oldPaymentReceive, paymentReceiveObj } = await this.validate(paymentReceiveId, paymentReceiveDTO, tenant?.metadata.baseCurrency, trx);
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onEditing, {
                trx,
                oldPaymentReceive,
                paymentReceiveDTO,
            });
            const paymentReceive = await this.paymentReceiveModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: paymentReceiveId,
                ...paymentReceiveObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onEdited, {
                paymentReceiveId,
                paymentReceive,
                oldPaymentReceive,
                paymentReceiveDTO,
                trx,
            });
            return paymentReceive;
        });
    }
    async validate(paymentReceiveId, paymentReceiveDTO, baseCurrency, trx) {
        const oldPaymentReceive = await this.paymentReceiveModel()
            .query(trx)
            .withGraphFetched('entries')
            .findById(paymentReceiveId)
            .forUpdate()
            .throwIfNotFound();
        this.validators.validatePaymentExistance(oldPaymentReceive);
        const customer = await this.customerModel()
            .query(trx)
            .findById(paymentReceiveDTO.customerId)
            .throwIfNotFound();
        const paymentReceiveObj = await this.transformEditDTOToModel(customer, paymentReceiveDTO, oldPaymentReceive);
        this.validators.validateCustomerNotModified(paymentReceiveDTO, oldPaymentReceive);
        if (paymentReceiveDTO.paymentReceiveNo) {
            await this.validators.validatePaymentReceiveNoExistance(paymentReceiveDTO.paymentReceiveNo, paymentReceiveId);
        }
        const depositAccount = await this.validators.getDepositAccountOrThrowError(paymentReceiveDTO.depositAccountId);
        await this.validators.validateEntriesIdsExistance(paymentReceiveId, paymentReceiveDTO.entries);
        this.validators.validatePaymentAccountCurrency(depositAccount.currencyCode, customer.currencyCode, baseCurrency);
        await this.validators.validateInvoicesIDsExistance(oldPaymentReceive.customerId, paymentReceiveDTO.entries, trx);
        await this.validators.validateInvoicesPaymentsAmount(paymentReceiveDTO.entries, oldPaymentReceive.entries, trx);
        return { oldPaymentReceive, paymentReceiveObj };
    }
};
exports.EditPaymentReceivedService = EditPaymentReceivedService;
exports.EditPaymentReceivedService = EditPaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [PaymentReceivedDTOTransformer_1.PaymentReceiveDTOTransformer,
        PaymentReceivedValidators_service_1.PaymentReceivedValidators,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        TenancyContext_service_1.TenancyContext, Function, Function])
], EditPaymentReceivedService);
//# sourceMappingURL=EditPaymentReceived.service.js.map