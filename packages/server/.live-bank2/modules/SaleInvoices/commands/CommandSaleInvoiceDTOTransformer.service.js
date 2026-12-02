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
exports.CommandSaleInvoiceDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const R = require("ramda");
const moment = require("moment");
require("../../../utils/moment-mysql");
const composeAsync = require("async/compose");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const CommandSaleInvoiceValidators_service_1 = require("./CommandSaleInvoiceValidators.service");
const SaleInvoiceIncrement_service_1 = require("./SaleInvoiceIncrement.service");
const BrandingTemplateDTOTransformer_1 = require("../../PdfTemplate/BrandingTemplateDTOTransformer");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const ItemEntriesTaxTransactions_service_1 = require("../../TaxRates/ItemEntriesTaxTransactions.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let CommandSaleInvoiceDTOTransformer = class CommandSaleInvoiceDTOTransformer {
    constructor(branchDTOTransform, warehouseDTOTransform, itemsEntriesService, validators, invoiceIncrement, taxDTOTransformer, brandingTemplatesTransformer, tenancyContext) {
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.itemsEntriesService = itemsEntriesService;
        this.validators = validators;
        this.invoiceIncrement = invoiceIncrement;
        this.taxDTOTransformer = taxDTOTransformer;
        this.brandingTemplatesTransformer = brandingTemplatesTransformer;
        this.tenancyContext = tenancyContext;
        this.transformDTOEntriesToModels = (saleInvoiceDTO) => {
            return saleInvoiceDTO.entries.map((entry) => {
                return ItemEntry_1.ItemEntry.fromJson({
                    ...entry,
                    isInclusiveTax: saleInvoiceDTO.isInclusiveTax,
                });
            });
        };
        this.getDueBalanceItemEntries = (entries) => {
            return (0, lodash_1.sumBy)(entries, (e) => e.amount);
        };
    }
    async transformDTOToModel(customer, saleInvoiceDTO, oldSaleInvoice) {
        const entriesModels = this.transformDTOEntriesToModels(saleInvoiceDTO);
        const amount = this.getDueBalanceItemEntries(entriesModels);
        const autoNextNumber = await this.invoiceIncrement.getNextInvoiceNumber();
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const invoiceNo = saleInvoiceDTO.invoiceNo || oldSaleInvoice?.invoiceNo || autoNextNumber;
        this.validators.validateInvoiceNoRequire(invoiceNo);
        const initialEntries = saleInvoiceDTO.entries.map((entry) => ({
            referenceType: 'SaleInvoice',
            isInclusiveTax: saleInvoiceDTO.isInclusiveTax,
            ...entry,
        }));
        const asyncEntries = await composeAsync(this.taxDTOTransformer.assocTaxRateFromTaxIdToEntries, this.taxDTOTransformer.assocTaxRateIdFromCodeToEntries, this.itemsEntriesService.setItemsEntriesDefaultAccounts)(initialEntries);
        const entries = R.compose(R.map(R.omit(['taxCode'])), associate_item_entries_index_1.assocItemEntriesDefaultIndex)(asyncEntries);
        const initialDTO = {
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(saleInvoiceDTO, [
                'delivered',
                'entries',
                'fromEstimateId',
                'attachments',
            ]), ['invoiceDate', 'dueDate']),
            balance: amount,
            currencyCode: customer.currencyCode,
            exchangeRate: saleInvoiceDTO.exchangeRate || 1,
            ...(saleInvoiceDTO.delivered &&
                !oldSaleInvoice?.deliveredAt && {
                deliveredAt: moment().toMySqlDateTime(),
            }),
            ...(!oldSaleInvoice && { paymentAmount: 0 }),
            ...(invoiceNo ? { invoiceNo } : {}),
            entries,
            userId: authorizedUser.id,
        };
        const initialAsyncDTO = await composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO), this.brandingTemplatesTransformer.assocDefaultBrandingTemplate('SaleInvoice'))(initialDTO);
        return R.compose(this.taxDTOTransformer.assocTaxAmountWithheldFromEntries)(initialAsyncDTO);
    }
};
exports.CommandSaleInvoiceDTOTransformer = CommandSaleInvoiceDTOTransformer;
exports.CommandSaleInvoiceDTOTransformer = CommandSaleInvoiceDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        ItemsEntries_service_1.ItemsEntriesService,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators,
        SaleInvoiceIncrement_service_1.SaleInvoiceIncrement,
        ItemEntriesTaxTransactions_service_1.ItemEntriesTaxTransactions,
        BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer,
        TenancyContext_service_1.TenancyContext])
], CommandSaleInvoiceDTOTransformer);
//# sourceMappingURL=CommandSaleInvoiceDTOTransformer.service.js.map