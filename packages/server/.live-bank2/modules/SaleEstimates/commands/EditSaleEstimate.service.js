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
exports.EditSaleEstimate = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const SaleEstimateValidators_service_1 = require("./SaleEstimateValidators.service");
const SaleEstimateDTOTransformer_service_1 = require("./SaleEstimateDTOTransformer.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const SaleEstimate_1 = require("../models/SaleEstimate");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const Customer_1 = require("../../Customers/models/Customer");
let EditSaleEstimate = class EditSaleEstimate {
    constructor(validators, itemsEntriesService, eventPublisher, uow, transformerDTO, saleEstimateModel, customerModel) {
        this.validators = validators;
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.transformerDTO = transformerDTO;
        this.saleEstimateModel = saleEstimateModel;
        this.customerModel = customerModel;
    }
    async editEstimate(estimateId, estimateDTO) {
        const oldSaleEstimate = await this.saleEstimateModel()
            .query()
            .findById(estimateId);
        this.validators.validateEstimateExistance(oldSaleEstimate);
        this.validators.validateExpirationDate(estimateDTO.estimateDate, estimateDTO.expirationDate);
        const customer = await this.customerModel()
            .query()
            .findById(estimateDTO.customerId)
            .throwIfNotFound();
        const estimateObj = await this.transformerDTO.transformDTOToModel(estimateDTO, customer, oldSaleEstimate);
        if (estimateDTO.estimateNumber) {
            await this.validators.validateEstimateNumberExistance(estimateDTO.estimateNumber, estimateId);
        }
        await this.itemsEntriesService.validateEntriesIdsExistance(estimateId, 'SaleEstimate', estimateDTO.entries);
        await this.itemsEntriesService.validateItemsIdsExistance(estimateDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(estimateDTO.entries);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onEditing, {
                oldSaleEstimate,
                estimateDTO,
                trx,
            });
            const saleEstimate = await this.saleEstimateModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: estimateId,
                ...estimateObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onEdited, {
                estimateId,
                saleEstimate,
                oldSaleEstimate,
                estimateDTO,
                trx,
            });
            return saleEstimate;
        });
    }
};
exports.EditSaleEstimate = EditSaleEstimate;
exports.EditSaleEstimate = EditSaleEstimate = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [SaleEstimateValidators_service_1.SaleEstimateValidators,
        ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleEstimateDTOTransformer_service_1.SaleEstimateDTOTransformer, Function, Function])
], EditSaleEstimate);
//# sourceMappingURL=EditSaleEstimate.service.js.map