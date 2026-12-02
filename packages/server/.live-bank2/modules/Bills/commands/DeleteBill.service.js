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
exports.DeleteBill = void 0;
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const BillsValidators_service_1 = require("./BillsValidators.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const Bill_1 = require("../models/Bill");
let DeleteBill = class DeleteBill {
    constructor(validators, uow, eventPublisher, billModel, itemEntryModel) {
        this.validators = validators;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.billModel = billModel;
        this.itemEntryModel = itemEntryModel;
    }
    async deleteBill(billId, trx) {
        return this.uow.withTransaction(async (trx) => {
            const oldBill = await this.validate(billId, trx);
            await this.eventPublisher.emitAsync(events_1.events.bill.onDeleting, {
                trx,
                oldBill,
            });
            await this.itemEntryModel()
                .query(trx)
                .where('reference_type', 'Bill')
                .where('reference_id', billId)
                .delete();
            await this.billModel().query(trx).findById(billId).delete();
            await this.eventPublisher.emitAsync(events_1.events.bill.onDeleted, {
                billId,
                oldBill,
                trx,
            });
        }, trx);
    }
    async validate(billId, trx) {
        const oldBill = await this.billModel()
            .query(trx)
            .findById(billId)
            .forUpdate()
            .withGraphFetched('entries')
            .throwIfNotFound();
        await this.validators.validateBillHasNoLandedCost(billId, trx);
        await this.validators.validateBillHasNoEntries(billId, trx);
        await this.validators.validateBillHasNoAppliedToCredit(billId, trx);
        return oldBill;
    }
};
exports.DeleteBill = DeleteBill;
exports.DeleteBill = DeleteBill = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(4, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [BillsValidators_service_1.BillsValidators,
        UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteBill);
//# sourceMappingURL=DeleteBill.service.js.map