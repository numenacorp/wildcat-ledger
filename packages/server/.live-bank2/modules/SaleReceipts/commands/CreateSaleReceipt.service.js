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
exports.CreateSaleReceipt = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptDTOTransformer_service_1 = require("./SaleReceiptDTOTransformer.service");
const SaleReceiptValidators_service_1 = require("./SaleReceiptValidators.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
const Customer_1 = require("../../Customers/models/Customer");
const events_1 = require("../../../common/events/events");
let CreateSaleReceipt = class CreateSaleReceipt {
    constructor(itemsEntriesService, eventEmitter, uow, transformer, validators, saleReceiptModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.transformer = transformer;
        this.validators = validators;
        this.saleReceiptModel = saleReceiptModel;
        this.customerModel = customerModel;
    }
    async createSaleReceipt(saleReceiptDTO, trx) {
        const paymentCustomer = await this.customerModel()
            .query()
            .findById(saleReceiptDTO.customerId)
            .throwIfNotFound();
        const saleReceiptObj = await this.transformer.transformDTOToModel(saleReceiptDTO, paymentCustomer);
        await this.validators.validateReceiptDepositAccountExistence(saleReceiptDTO.depositAccountId);
        await this.itemsEntriesService.validateItemsIdsExistance(saleReceiptDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(saleReceiptDTO.entries);
        if (saleReceiptDTO.receiptNumber) {
            await this.validators.validateReceiptNumberUnique(saleReceiptDTO.receiptNumber);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onCreating, {
                saleReceiptDTO,
                trx,
            });
            const saleReceipt = await this.saleReceiptModel()
                .query(trx)
                .upsertGraph({
                ...saleReceiptObj,
            });
            await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onCreated, {
                saleReceipt,
                saleReceiptId: saleReceipt.id,
                saleReceiptDTO,
                trx,
            });
            return saleReceipt;
        }, trx);
    }
};
exports.CreateSaleReceipt = CreateSaleReceipt;
exports.CreateSaleReceipt = CreateSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleReceiptDTOTransformer_service_1.SaleReceiptDTOTransformer,
        SaleReceiptValidators_service_1.SaleReceiptValidators, Function, Function])
], CreateSaleReceipt);
//# sourceMappingURL=CreateSaleReceipt.service.js.map