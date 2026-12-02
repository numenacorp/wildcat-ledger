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
exports.LandedCostGLEntriesService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const BaseLandedCost_service_1 = require("../BaseLandedCost.service");
const BillLandedCost_1 = require("../models/BillLandedCost");
const Ledger_1 = require("../../../Ledger/Ledger");
const LedgerStorage_service_1 = require("../../../Ledger/LedgerStorage.service");
const Accounts_types_1 = require("../../../Accounts/Accounts.types");
let LandedCostGLEntriesService = class LandedCostGLEntriesService extends BaseLandedCost_service_1.BaseLandedCostService {
    constructor(ledgerStorage, billLandedCostModel) {
        super();
        this.ledgerStorage = ledgerStorage;
        this.billLandedCostModel = billLandedCostModel;
        this.createLandedCostGLEntries = async (billLandedCostId, trx) => {
            const allocatedLandedCost = await this.billLandedCostModel()
                .query(trx)
                .findById(billLandedCostId)
                .withGraphFetched('bill')
                .withGraphFetched('allocateEntries.itemEntry.item');
            if (!allocatedLandedCost?.bill) {
                throw new Error('BillLandedCost or associated Bill not found');
            }
            const ledger = this.getLandedCostLedger(allocatedLandedCost, allocatedLandedCost.bill);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertLandedCostGLEntries = async (landedCostId, trx) => {
            await this.ledgerStorage.deleteByReference(landedCostId, 'LandedCost', trx);
        };
    }
    getLandedCostGLCommonEntry(bill, allocatedLandedCost) {
        return {
            date: moment(bill.billDate).format('YYYY-MM-DD'),
            currencyCode: allocatedLandedCost.currencyCode,
            exchangeRate: allocatedLandedCost.exchangeRate,
            transactionType: 'LandedCost',
            transactionId: allocatedLandedCost.id,
            transactionNumber: bill.billNumber,
            referenceNumber: bill.referenceNo,
            branchId: bill.branchId,
            projectId: bill.projectId,
            credit: 0,
            debit: 0,
        };
    }
    getLandedCostGLInventoryEntry(bill, allocatedLandedCost, allocatedEntry, index) {
        const commonEntry = this.getLandedCostGLCommonEntry(bill, allocatedLandedCost);
        const itemEntry = allocatedEntry.itemEntry;
        const item = itemEntry?.item;
        const isInventory = item && ['inventory'].indexOf(item.type) !== -1;
        const accountId = isInventory
            ? item?.inventoryAccountId
            : itemEntry?.costAccountId;
        if (!accountId) {
            throw new Error(`Cannot determine GL account for landed cost allocate entry (entryId: ${allocatedEntry.entryId})`);
        }
        const localAmount = allocatedEntry.cost * (allocatedLandedCost.exchangeRate || 1);
        return {
            ...commonEntry,
            debit: localAmount,
            accountId,
            index: index + 1,
            indexGroup: 10,
            itemId: itemEntry?.itemId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
        };
    }
    getLandedCostGLCostEntry(bill, allocatedLandedCost) {
        const commonEntry = this.getLandedCostGLCommonEntry(bill, allocatedLandedCost);
        return {
            ...commonEntry,
            credit: allocatedLandedCost.localAmount,
            accountId: allocatedLandedCost.costAccountId,
            index: 1,
            indexGroup: 20,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
        };
    }
    getLandedCostGLEntries(allocatedLandedCost, bill) {
        const inventoryEntries = allocatedLandedCost.allocateEntries.map((allocatedEntry, index) => this.getLandedCostGLInventoryEntry(bill, allocatedLandedCost, allocatedEntry, index));
        const costEntry = this.getLandedCostGLCostEntry(bill, allocatedLandedCost);
        return [...inventoryEntries, costEntry];
    }
    getLandedCostLedger(allocatedLandedCost, bill) {
        const entries = this.getLandedCostGLEntries(allocatedLandedCost, bill);
        return new Ledger_1.Ledger(entries);
    }
};
exports.LandedCostGLEntriesService = LandedCostGLEntriesService;
exports.LandedCostGLEntriesService = LandedCostGLEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(BillLandedCost_1.BillLandedCost.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], LandedCostGLEntriesService);
//# sourceMappingURL=LandedCostGLEntries.service.js.map