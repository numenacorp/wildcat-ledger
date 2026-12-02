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
exports.DeleteSaleReceipt = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptValidators_service_1 = require("./SaleReceiptValidators.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const events_1 = require("../../../common/events/events");
let DeleteSaleReceipt = class DeleteSaleReceipt {
    constructor(eventPublisher, uow, validators, saleReceiptModel, itemEntryModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validators = validators;
        this.saleReceiptModel = saleReceiptModel;
        this.itemEntryModel = itemEntryModel;
    }
    async deleteSaleReceipt(saleReceiptId, trx) {
        const oldSaleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .withGraphFetched('entries');
        this.validators.validateReceiptExistence(oldSaleReceipt);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleReceipt.onDeleting, {
                trx,
                oldSaleReceipt,
            });
            await this.itemEntryModel()
                .query(trx)
                .where('reference_id', saleReceiptId)
                .where('reference_type', 'SaleReceipt')
                .delete();
            await this.saleReceiptModel()
                .query(trx)
                .where('id', saleReceiptId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.saleReceipt.onDeleted, {
                saleReceiptId,
                oldSaleReceipt,
                trx,
            });
        }, trx);
    }
};
exports.DeleteSaleReceipt = DeleteSaleReceipt;
exports.DeleteSaleReceipt = DeleteSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(4, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleReceiptValidators_service_1.SaleReceiptValidators, Function, Function])
], DeleteSaleReceipt);
//# sourceMappingURL=DeleteSaleReceipt.service.js.map