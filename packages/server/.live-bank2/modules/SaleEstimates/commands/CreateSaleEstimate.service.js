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
exports.CreateSaleEstimate = void 0;
const common_1 = require("@nestjs/common");
const SaleEstimateDTOTransformer_service_1 = require("./SaleEstimateDTOTransformer.service");
const SaleEstimateValidators_service_1 = require("./SaleEstimateValidators.service");
const SaleEstimate_1 = require("../models/SaleEstimate");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const Customer_1 = require("../../Customers/models/Customer");
let CreateSaleEstimate = class CreateSaleEstimate {
    constructor(saleEstimateModel, customerModel, itemsEntriesService, eventPublisher, uow, transformerDTO, validators) {
        this.saleEstimateModel = saleEstimateModel;
        this.customerModel = customerModel;
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.transformerDTO = transformerDTO;
        this.validators = validators;
    }
    async createEstimate(estimateDTO, trx) {
        const customer = await this.customerModel()
            .query()
            .findById(estimateDTO.customerId)
            .throwIfNotFound();
        this.validators.validateExpirationDate(estimateDTO.estimateDate, estimateDTO.expirationDate);
        const estimateObj = await this.transformerDTO.transformDTOToModel(estimateDTO, customer);
        await this.validators.validateEstimateNumberExistance(estimateObj.estimateNumber);
        await this.itemsEntriesService.validateItemsIdsExistance(estimateDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(estimateDTO.entries);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onCreating, {
                estimateDTO,
                trx,
            });
            const saleEstimate = await this.saleEstimateModel()
                .query(trx)
                .upsertGraphAndFetch({
                ...estimateObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onCreated, {
                saleEstimate,
                saleEstimateId: saleEstimate.id,
                saleEstimateDTO: estimateDTO,
                trx,
            });
            return saleEstimate;
        }, trx);
    }
};
exports.CreateSaleEstimate = CreateSaleEstimate;
exports.CreateSaleEstimate = CreateSaleEstimate = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(1, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [Function, Function, ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleEstimateDTOTransformer_service_1.SaleEstimateDTOTransformer,
        SaleEstimateValidators_service_1.SaleEstimateValidators])
], CreateSaleEstimate);
//# sourceMappingURL=CreateSaleEstimate.service.js.map