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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseLandedCostService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const BillLandedCost_1 = require("./models/BillLandedCost");
const ServiceError_1 = require("../../Items/ServiceError");
const utils_1 = require("./utils");
const TransctionLandedCost_service_1 = require("./commands/TransctionLandedCost.service");
class BaseLandedCostService {
    constructor() {
        this.validateAllocateCostItems = (purchaseInvoiceEntries, landedCostItems) => {
            const purchaseInvoiceItems = purchaseInvoiceEntries.map((e) => e.id);
            const landedCostItemsIds = landedCostItems.map((item) => item.entryId);
            const notFoundItemsIds = (0, lodash_1.difference)(purchaseInvoiceItems, landedCostItemsIds);
            if (notFoundItemsIds.length > 0) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.LANDED_COST_ITEMS_IDS_NOT_FOUND);
            }
        };
        this.getLandedCostOrThrowError = async (transactionType, transactionId) => {
            const Model = await this.transactionLandedCost.getModel(transactionType);
            const model = await Model().query().findById(transactionId);
            if (!model) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.LANDED_COST_TRANSACTION_NOT_FOUND);
            }
            return this.transactionLandedCost.transformToLandedCost(transactionType, model);
        };
        this.getLandedCostEntry = async (transactionType, transactionId, transactionEntryId) => {
            const Model = await this.transactionLandedCost.getModel(transactionType);
            const relation = utils_1.CONFIG.COST_TYPES[transactionType].entries;
            const entry = await Model()
                .relatedQuery(relation)
                .for(transactionId)
                .findOne('id', transactionEntryId)
                .where('landedCost', true)
                .onBuild((q) => {
                if (transactionType === 'Bill') {
                    q.withGraphFetched('item');
                }
                else if (transactionType === 'Expense') {
                    q.withGraphFetched('expenseAccount');
                }
            });
            if (!entry) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.LANDED_COST_ENTRY_NOT_FOUND);
            }
            return this.transactionLandedCost.transformToLandedCostEntry(transactionType, entry);
        };
        this.getAllocateItemsCostTotal = (landedCostDTO) => {
            return (0, lodash_1.sumBy)(landedCostDTO.items, 'cost');
        };
        this.validateLandedCostEntryAmount = (unallocatedCost, amount) => {
            if (unallocatedCost < amount) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.COST_AMOUNT_BIGGER_THAN_UNALLOCATED_AMOUNT);
            }
        };
        this.getBillLandedCostOrThrowError = async (landedCostId) => {
            const billLandedCost = await this.billLandedCostModel()
                .query()
                .findById(landedCostId);
            if (!billLandedCost) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.BILL_LANDED_COST_NOT_FOUND);
            }
            return billLandedCost;
        };
    }
    transformToBillLandedCost(landedCostDTO, bill, costTransaction, costTransactionEntry) {
        const amount = (0, lodash_1.sumBy)(landedCostDTO.items, 'cost');
        return {
            billId: bill.id,
            fromTransactionType: landedCostDTO.transactionType,
            fromTransactionId: landedCostDTO.transactionId,
            fromTransactionEntryId: landedCostDTO.transactionEntryId,
            amount,
            currencyCode: costTransaction.currencyCode,
            exchangeRate: costTransaction.exchangeRate || 1,
            allocationMethod: landedCostDTO.allocationMethod,
            allocateEntries: landedCostDTO.items,
            description: landedCostDTO.description,
            costAccountId: costTransactionEntry.costAccountId,
        };
    }
}
exports.BaseLandedCostService = BaseLandedCostService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", TransctionLandedCost_service_1.TransactionLandedCost)
], BaseLandedCostService.prototype, "transactionLandedCost", void 0);
__decorate([
    (0, common_1.Inject)(BillLandedCost_1.BillLandedCost.name),
    __metadata("design:type", Function)
], BaseLandedCostService.prototype, "billLandedCostModel", void 0);
//# sourceMappingURL=BaseLandedCost.service.js.map