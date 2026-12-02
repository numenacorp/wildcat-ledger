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
exports.SaleReceiptDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const lodash_1 = require("lodash");
const composeAsync = require("async/compose");
const moment = require("moment");
const SaleReceiptIncrement_service_1 = require("./SaleReceiptIncrement.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const SaleReceiptValidators_service_1 = require("./SaleReceiptValidators.service");
const BrandingTemplateDTOTransformer_1 = require("../../PdfTemplate/BrandingTemplateDTOTransformer");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
let SaleReceiptDTOTransformer = class SaleReceiptDTOTransformer {
    constructor(itemsEntriesService, branchDTOTransform, warehouseDTOTransform, validators, receiptIncrement, brandingTemplatesTransformer, itemEntryModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.validators = validators;
        this.receiptIncrement = receiptIncrement;
        this.brandingTemplatesTransformer = brandingTemplatesTransformer;
        this.itemEntryModel = itemEntryModel;
    }
    async transformDTOToModel(saleReceiptDTO, paymentCustomer, oldSaleReceipt) {
        const amount = (0, lodash_1.sumBy)(saleReceiptDTO.entries, (e) => this.itemEntryModel().calcAmount(e));
        const autoNextNumber = await this.receiptIncrement.getNextReceiptNumber();
        const receiptNumber = saleReceiptDTO.receiptNumber ||
            oldSaleReceipt?.receiptNumber ||
            autoNextNumber;
        this.validators.validateReceiptNoRequire(receiptNumber);
        const initialEntries = saleReceiptDTO.entries.map((entry) => ({
            reference_type: 'SaleReceipt',
            ...entry,
        }));
        const asyncEntries = await composeAsync(this.itemsEntriesService.setItemsEntriesDefaultAccounts)(initialEntries);
        const entries = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex)(asyncEntries);
        const initialDTO = {
            amount,
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(saleReceiptDTO, ['closed', 'entries', 'attachments']), ['receiptDate']),
            currencyCode: paymentCustomer.currencyCode,
            exchangeRate: saleReceiptDTO.exchangeRate || 1,
            receiptNumber,
            ...(saleReceiptDTO.closed &&
                !oldSaleReceipt?.closedAt && {
                closedAt: moment().toMySqlDateTime(),
            }),
            entries,
        };
        const asyncDto = await composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO), this.brandingTemplatesTransformer.assocDefaultBrandingTemplate('SaleReceipt'))(initialDTO);
        return asyncDto;
    }
};
exports.SaleReceiptDTOTransformer = SaleReceiptDTOTransformer;
exports.SaleReceiptDTOTransformer = SaleReceiptDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        SaleReceiptValidators_service_1.SaleReceiptValidators,
        SaleReceiptIncrement_service_1.SaleReceiptIncrement,
        BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer, Function])
], SaleReceiptDTOTransformer);
//# sourceMappingURL=SaleReceiptDTOTransformer.service.js.map