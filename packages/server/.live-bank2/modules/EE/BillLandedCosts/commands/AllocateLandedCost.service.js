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
exports.AllocateLandedCostService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const Bill_1 = require("../../../Bills/models/Bill");
const BillLandedCost_1 = require("../models/BillLandedCost");
const BaseLandedCost_service_1 = require("../BaseLandedCost.service");
const BillLandedCosts_events_1 = require("../BillLandedCosts.events");
let AllocateLandedCostService = class AllocateLandedCostService extends BaseLandedCost_service_1.BaseLandedCostService {
    constructor(uow, eventPublisher, billModel, billLandedCostModel) {
        super();
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.billModel = billModel;
        this.billLandedCostModel = billLandedCostModel;
    }
    async allocateLandedCost(allocateCostDTO, billId) {
        const amount = this.getAllocateItemsCostTotal(allocateCostDTO);
        const bill = await this.billModel()
            .query()
            .findById(billId)
            .withGraphFetched('entries')
            .throwIfNotFound();
        const costTransaction = await this.getLandedCostOrThrowError(allocateCostDTO.transactionType, allocateCostDTO.transactionId);
        const costTransactionEntry = await this.getLandedCostEntry(allocateCostDTO.transactionType, allocateCostDTO.transactionId, allocateCostDTO.transactionEntryId);
        this.validateAllocateCostItems(bill.entries, allocateCostDTO.items);
        this.validateLandedCostEntryAmount(costTransactionEntry.unallocatedCostAmount, amount);
        const billLandedCostObj = this.transformToBillLandedCost(allocateCostDTO, bill, costTransaction, costTransactionEntry);
        return this.uow.withTransaction(async (trx) => {
            const billLandedCost = await this.billLandedCostModel()
                .query(trx)
                .insertGraph(billLandedCostObj);
            await this.eventPublisher.emitAsync(BillLandedCosts_events_1.billLandedCostEvents.onCreated, {
                bill,
                billLandedCostId: billLandedCost.id,
                billLandedCost,
                costTransaction,
                costTransactionEntry,
                trx,
            });
            return billLandedCost;
        });
    }
};
exports.AllocateLandedCostService = AllocateLandedCostService;
exports.AllocateLandedCostService = AllocateLandedCostService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(3, (0, common_1.Inject)(BillLandedCost_1.BillLandedCost.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], AllocateLandedCostService);
//# sourceMappingURL=AllocateLandedCost.service.js.map