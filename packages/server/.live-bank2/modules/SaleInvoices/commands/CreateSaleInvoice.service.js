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
exports.CreateSaleInvoice = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const CommandSaleInvoiceValidators_service_1 = require("./CommandSaleInvoiceValidators.service");
const CommandSaleInvoiceDTOTransformer_service_1 = require("./CommandSaleInvoiceDTOTransformer.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const SaleEstimateValidators_service_1 = require("../../SaleEstimates/commands/SaleEstimateValidators.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
const SaleEstimate_1 = require("../../SaleEstimates/models/SaleEstimate");
const Customer_1 = require("../../Customers/models/Customer");
const events_1 = require("../../../common/events/events");
const SubscriptionAccess_service_1 = require("../../Subscription/access/SubscriptionAccess.service");
let CreateSaleInvoice = class CreateSaleInvoice {
    constructor(itemsEntriesService, validators, transformerDTO, eventPublisher, commandEstimateValidators, uow, subscriptionAccess, saleInvoiceModel, saleEstimateModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.eventPublisher = eventPublisher;
        this.commandEstimateValidators = commandEstimateValidators;
        this.uow = uow;
        this.subscriptionAccess = subscriptionAccess;
        this.saleInvoiceModel = saleInvoiceModel;
        this.saleEstimateModel = saleEstimateModel;
        this.customerModel = customerModel;
        this.createSaleInvoice = async (saleInvoiceDTO, trx) => {
            await this.subscriptionAccess.assertCanWrite();
            const customer = await this.customerModel()
                .query()
                .findById(saleInvoiceDTO.customerId)
                .throwIfNotFound();
            if (saleInvoiceDTO.fromEstimateId) {
                const fromEstimate = await this.saleEstimateModel()
                    .query()
                    .findById(saleInvoiceDTO.fromEstimateId)
                    .throwIfNotFound();
                this.commandEstimateValidators.validateEstimateNotConverted(fromEstimate);
            }
            await this.itemsEntriesService.validateItemsIdsExistance(saleInvoiceDTO.entries);
            await this.itemsEntriesService.validateNonSellableEntriesItems(saleInvoiceDTO.entries);
            const saleInvoiceObj = await this.transformCreateDTOToModel(customer, saleInvoiceDTO);
            if (saleInvoiceObj.invoiceNo) {
                await this.validators.validateInvoiceNumberUnique(saleInvoiceObj.invoiceNo);
            }
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onCreating, {
                    saleInvoiceDTO,
                    trx,
                });
                const saleInvoice = await this.saleInvoiceModel()
                    .query(trx)
                    .upsertGraph(saleInvoiceObj);
                const eventPayload = {
                    saleInvoice,
                    saleInvoiceDTO,
                    saleInvoiceId: saleInvoice.id,
                    trx,
                };
                await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onCreated, eventPayload);
                return saleInvoice;
            }, trx);
        };
        this.transformCreateDTOToModel = async (customer, saleInvoiceDTO) => {
            return this.transformerDTO.transformDTOToModel(customer, saleInvoiceDTO);
        };
    }
};
exports.CreateSaleInvoice = CreateSaleInvoice;
exports.CreateSaleInvoice = CreateSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(7, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(8, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(9, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators,
        CommandSaleInvoiceDTOTransformer_service_1.CommandSaleInvoiceDTOTransformer,
        event_emitter_1.EventEmitter2,
        SaleEstimateValidators_service_1.SaleEstimateValidators,
        UnitOfWork_service_1.UnitOfWork,
        SubscriptionAccess_service_1.SubscriptionAccessService, Function, Function, Function])
], CreateSaleInvoice);
//# sourceMappingURL=CreateSaleInvoice.service.js.map