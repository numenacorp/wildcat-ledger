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
exports.WriteoffSaleInvoice = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CommandSaleInvoiceValidators_service_1 = require("./CommandSaleInvoiceValidators.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
let WriteoffSaleInvoice = class WriteoffSaleInvoice {
    constructor(eventPublisher, uow, validators, saleInvoiceModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validators = validators;
        this.saleInvoiceModel = saleInvoiceModel;
        this.writeOff = async (saleInvoiceId, writeoffDTO) => {
            return this.uow.withTransaction(async (trx) => {
                const saleInvoice = await this.validate(saleInvoiceId, trx, false);
                const eventPayload = {
                    saleInvoiceId,
                    saleInvoice,
                    writeoffDTO,
                    trx,
                };
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onWriteoff, eventPayload);
                const newSaleInvoice = await this.saleInvoiceModel()
                    .query(trx)
                    .patch({
                    writtenoffExpenseAccountId: writeoffDTO.expenseAccountId,
                    writtenoffAmount: saleInvoice.dueAmount,
                    writtenoffAt: new Date(),
                })
                    .findById(saleInvoiceId);
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onWrittenoff, eventPayload);
                return newSaleInvoice;
            });
        };
        this.cancelWrittenoff = async (saleInvoiceId) => {
            return this.uow.withTransaction(async (trx) => {
                const saleInvoice = await this.validate(saleInvoiceId, trx, true);
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onWrittenoffCancel, {
                    saleInvoice,
                    trx,
                });
                const newSaleInvoice = await this.saleInvoiceModel()
                    .query(trx)
                    .patch({
                    writtenoffAmount: null,
                    writtenoffAt: null,
                })
                    .findById(saleInvoiceId);
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onWrittenoffCanceled, {
                    saleInvoice,
                    trx,
                });
                return newSaleInvoice;
            });
        };
    }
    async validate(saleInvoiceId, trx, expectWrittenoff) {
        const saleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .forUpdate()
            .throwIfNotFound();
        if (expectWrittenoff) {
            this.validateSaleInvoiceNotWrittenoff(saleInvoice);
        }
        else {
            this.validateSaleInvoiceAlreadyWrittenoff(saleInvoice);
        }
        return saleInvoice;
    }
    validateSaleInvoiceNotWrittenoff(saleInvoice) {
        if (!saleInvoice.isWrittenoff) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_NOT_WRITTEN_OFF);
        }
    }
    validateSaleInvoiceAlreadyWrittenoff(saleInvoice) {
        if (saleInvoice.isWrittenoff) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_ALREADY_WRITTEN_OFF);
        }
    }
};
exports.WriteoffSaleInvoice = WriteoffSaleInvoice;
exports.WriteoffSaleInvoice = WriteoffSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators, Function])
], WriteoffSaleInvoice);
//# sourceMappingURL=WriteoffSaleInvoice.service.js.map