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
exports.EditSaleInvoice = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const CommandSaleInvoiceValidators_service_1 = require("./CommandSaleInvoiceValidators.service");
const CommandSaleInvoiceDTOTransformer_service_1 = require("./CommandSaleInvoiceDTOTransformer.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const events_1 = require("../../../common/events/events");
const SaleInvoice_1 = require("../models/SaleInvoice");
const Customer_1 = require("../../Customers/models/Customer");
let EditSaleInvoice = class EditSaleInvoice {
    constructor(itemsEntriesService, eventPublisher, validators, transformerDTO, uow, saleInvoiceModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.uow = uow;
        this.saleInvoiceModel = saleInvoiceModel;
        this.customerModel = customerModel;
        this.tranformEditDTOToModel = async (customer, saleInvoiceDTO, oldSaleInvoice) => {
            return this.transformerDTO.transformDTOToModel(customer, saleInvoiceDTO, oldSaleInvoice);
        };
    }
    async editSaleInvoice(saleInvoiceId, saleInvoiceDTO) {
        return this.uow.withTransaction(async (trx) => {
            const { oldSaleInvoice, saleInvoiceObj } = await this.validate(saleInvoiceId, saleInvoiceDTO, trx);
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onEditing, {
                trx,
                oldSaleInvoice,
                saleInvoiceDTO,
            });
            const saleInvoice = await this.saleInvoiceModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: saleInvoiceId,
                ...saleInvoiceObj,
            });
            const editEventPayload = {
                saleInvoiceId,
                saleInvoice,
                saleInvoiceDTO,
                oldSaleInvoice,
                trx,
            };
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onEdited, editEventPayload);
            return saleInvoice;
        });
    }
    async validate(saleInvoiceId, saleInvoiceDTO, trx) {
        const oldSaleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .forUpdate()
            .withGraphFetched('entries')
            .throwIfNotFound();
        const customer = await this.customerModel()
            .query(trx)
            .findById(saleInvoiceDTO.customerId)
            .throwIfNotFound();
        await this.itemsEntriesService.validateItemsIdsExistance(saleInvoiceDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(saleInvoiceDTO.entries);
        await this.itemsEntriesService.validateEntriesIdsExistance(saleInvoiceId, 'SaleInvoice', saleInvoiceDTO.entries);
        const saleInvoiceObj = await this.tranformEditDTOToModel(customer, saleInvoiceDTO, oldSaleInvoice);
        if (saleInvoiceObj.invoiceNo) {
            await this.validators.validateInvoiceNumberUnique(saleInvoiceObj.invoiceNo, saleInvoiceId);
        }
        this.validators.validateInvoiceAmountBiggerPaymentAmount(saleInvoiceObj.balance, oldSaleInvoice.paymentAmount);
        return { oldSaleInvoice, saleInvoiceObj };
    }
};
exports.EditSaleInvoice = EditSaleInvoice;
exports.EditSaleInvoice = EditSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators,
        CommandSaleInvoiceDTOTransformer_service_1.CommandSaleInvoiceDTOTransformer,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], EditSaleInvoice);
//# sourceMappingURL=EditSaleInvoice.service.js.map