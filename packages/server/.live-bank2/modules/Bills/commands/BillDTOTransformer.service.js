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
exports.BillDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const moment = require("moment");
const R = require("ramda");
const composeAsync = require("async/compose");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const Item_1 = require("../../Items/models/Item");
const ItemEntriesTaxTransactions_service_1 = require("../../TaxRates/ItemEntriesTaxTransactions.service");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let BillDTOTransformer = class BillDTOTransformer {
    constructor(branchDTOTransform, warehouseDTOTransform, taxDTOTransformer, tenancyContext, itemEntryModel, itemModel) {
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.taxDTOTransformer = taxDTOTransformer;
        this.tenancyContext = tenancyContext;
        this.itemEntryModel = itemEntryModel;
        this.itemModel = itemModel;
    }
    getBillEntriesTotal(entries) {
        return (0, lodash_1.sumBy)(entries, (e) => this.itemEntryModel().calcAmount(e));
    }
    async billDTOToModel(billDTO, vendor, oldBill) {
        const amount = (0, lodash_1.sumBy)(billDTO.entries, (e) => this.itemEntryModel().calcAmount(e));
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const billNumber = billDTO.billNumber || oldBill?.billNumber;
        const initialEntries = billDTO.entries.map((entry) => ({
            referenceType: 'Bill',
            isInclusiveTax: billDTO.isInclusiveTax,
            ...(0, lodash_1.omit)(entry, ['amount']),
        }));
        const asyncEntries = await composeAsync(this.taxDTOTransformer.assocTaxRateFromTaxIdToEntries, this.taxDTOTransformer.assocTaxRateIdFromCodeToEntries, this.setBillEntriesDefaultAccounts())(initialEntries);
        const entries = R.compose(R.map(R.omit(['taxCode'])), associate_item_entries_index_1.assocItemEntriesDefaultIndex)(asyncEntries);
        const initialDTO = {
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(billDTO, ['open', 'entries', 'attachments']), [
                'billDate',
                'dueDate',
            ]),
            amount,
            landedCostAmount: 0,
            currencyCode: vendor.currencyCode,
            exchangeRate: billDTO.exchangeRate || 1,
            billNumber,
            entries,
            ...(billDTO.open &&
                !oldBill?.openedAt && {
                openedAt: moment().toMySqlDateTime(),
            }),
            userId: authorizedUser.id,
        };
        const asyncDto = await composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO))(initialDTO);
        return R.compose(this.taxDTOTransformer.assocTaxAmountWithheldFromEntries)(asyncDto);
    }
    setBillEntriesDefaultAccounts() {
        return async (entries) => {
            const entriesItemsIds = entries.map((e) => e.itemId);
            const items = await this.itemModel()
                .query()
                .whereIn('id', entriesItemsIds);
            return entries.map((entry) => {
                const item = items.find((i) => i.id === entry.itemId);
                return {
                    ...entry,
                    ...(item.type !== 'inventory' && {
                        costAccountId: entry.costAccountId || item.costAccountId,
                    }),
                };
            });
        };
    }
};
exports.BillDTOTransformer = BillDTOTransformer;
exports.BillDTOTransformer = BillDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __param(5, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        ItemEntriesTaxTransactions_service_1.ItemEntriesTaxTransactions,
        TenancyContext_service_1.TenancyContext, Function, Function])
], BillDTOTransformer);
//# sourceMappingURL=BillDTOTransformer.service.js.map