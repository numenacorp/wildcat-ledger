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
exports.RevertAllocatedLandedCost = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const BaseLandedCost_service_1 = require("../BaseLandedCost.service");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const BillLandedCosts_events_1 = require("../BillLandedCosts.events");
const BillLandedCostEntry_1 = require("../models/BillLandedCostEntry");
let RevertAllocatedLandedCost = class RevertAllocatedLandedCost extends BaseLandedCost_service_1.BaseLandedCostService {
    constructor(eventPublisher, uow, billLandedCostEntryModel) {
        super();
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.billLandedCostEntryModel = billLandedCostEntryModel;
        this.deleteLandedCost = async (landedCostId, trx) => {
            await this.billLandedCostEntryModel()
                .query(trx)
                .where('bill_located_cost_id', landedCostId)
                .delete();
            await this.billLandedCostModel()
                .query(trx)
                .where('id', landedCostId)
                .delete();
        };
    }
    async deleteAllocatedLandedCost(landedCostId) {
        const oldBillLandedCost = await this.getBillLandedCostOrThrowError(landedCostId);
        return this.uow.withTransaction(async (trx) => {
            await this.deleteLandedCost(landedCostId, trx);
            await this.eventPublisher.emitAsync(BillLandedCosts_events_1.billLandedCostEvents.onDeleted, {
                oldBillLandedCost: oldBillLandedCost,
                billId: oldBillLandedCost.billId,
                trx,
            });
            return { landedCostId };
        });
    }
};
exports.RevertAllocatedLandedCost = RevertAllocatedLandedCost;
exports.RevertAllocatedLandedCost = RevertAllocatedLandedCost = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BillLandedCostEntry_1.BillLandedCostEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], RevertAllocatedLandedCost);
//# sourceMappingURL=RevertAllocatedLandedCost.service.js.map