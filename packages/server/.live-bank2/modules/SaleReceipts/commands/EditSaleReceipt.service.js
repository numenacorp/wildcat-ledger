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
exports.EditSaleReceipt = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptValidators_service_1 = require("./SaleReceiptValidators.service");
const SaleReceiptDTOTransformer_service_1 = require("./SaleReceiptDTOTransformer.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const Customer_1 = require("../../Customers/models/Customer");
let EditSaleReceipt = class EditSaleReceipt {
    constructor(itemsEntriesService, eventPublisher, uow, validators, dtoTransformer, saleReceiptModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validators = validators;
        this.dtoTransformer = dtoTransformer;
        this.saleReceiptModel = saleReceiptModel;
        this.customerModel = customerModel;
    }
    async editSaleReceipt(saleReceiptId, saleReceiptDTO) {
        const oldSaleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .withGraphFetched('entries')
            .throwIfNotFound();
        const paymentCustomer = await this.customerModel()
            .query()
            .findById(saleReceiptDTO.customerId)
            .throwIfNotFound();
        const saleReceiptObj = await this.dtoTransformer.transformDTOToModel(saleReceiptDTO, paymentCustomer, oldSaleReceipt);
        await this.validators.validateReceiptDepositAccountExistence(saleReceiptDTO.depositAccountId);
        await this.itemsEntriesService.validateItemsIdsExistance(saleReceiptDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(saleReceiptDTO.entries);
        if (saleReceiptDTO.receiptNumber) {
            await this.validators.validateReceiptNumberUnique(saleReceiptDTO.receiptNumber, saleReceiptId);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleReceipt.onEditing, {
                oldSaleReceipt,
                saleReceiptDTO,
                trx,
            });
            const saleReceipt = await this.saleReceiptModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: saleReceiptId,
                ...saleReceiptObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleReceipt.onEdited, {
                oldSaleReceipt,
                saleReceipt,
                saleReceiptDTO,
                trx,
            });
            return saleReceipt;
        });
    }
};
exports.EditSaleReceipt = EditSaleReceipt;
exports.EditSaleReceipt = EditSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleReceiptValidators_service_1.SaleReceiptValidators,
        SaleReceiptDTOTransformer_service_1.SaleReceiptDTOTransformer, Function, Function])
], EditSaleReceipt);
//# sourceMappingURL=EditSaleReceipt.service.js.map