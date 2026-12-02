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
exports.SaleEstimateDTOTransformer = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const composeAsync = require("async/compose");
const SaleEstimateValidators_service_1 = require("./SaleEstimateValidators.service");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const moment = require("moment");
const SaleEstimateIncrement_service_1 = require("./SaleEstimateIncrement.service");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const BrandingTemplateDTOTransformer_1 = require("../../PdfTemplate/BrandingTemplateDTOTransformer");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
let SaleEstimateDTOTransformer = class SaleEstimateDTOTransformer {
    constructor(itemEntryModel, validators, branchDTOTransform, warehouseDTOTransform, estimateIncrement, brandingTemplatesTransformer) {
        this.itemEntryModel = itemEntryModel;
        this.validators = validators;
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.estimateIncrement = estimateIncrement;
        this.brandingTemplatesTransformer = brandingTemplatesTransformer;
    }
    async transformDTOToModel(estimateDTO, paymentCustomer, oldSaleEstimate) {
        const amount = (0, lodash_1.sumBy)(estimateDTO.entries, (e) => this.itemEntryModel().calcAmount(e));
        const autoNextNumber = await this.estimateIncrement.getNextEstimateNumber();
        const estimateNumber = estimateDTO.estimateNumber ||
            oldSaleEstimate?.estimateNumber ||
            autoNextNumber;
        this.validators.validateEstimateNoRequire(estimateNumber);
        const entries = R.compose(R.map((entry) => R.assoc('reference_type', 'SaleEstimate', entry)), associate_item_entries_index_1.assocItemEntriesDefaultIndex)(estimateDTO.entries);
        const initialDTO = {
            amount,
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(estimateDTO, ['delivered', 'entries', 'attachments']), ['estimateDate', 'expirationDate']),
            currencyCode: paymentCustomer.currencyCode,
            exchangeRate: estimateDTO.exchangeRate || 1,
            ...(estimateNumber ? { estimateNumber } : {}),
            entries,
            ...(estimateDTO.delivered &&
                !oldSaleEstimate?.deliveredAt && {
                deliveredAt: moment().toMySqlDateTime(),
            }),
        };
        const asyncDto = await composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO), this.brandingTemplatesTransformer.assocDefaultBrandingTemplate('SaleEstimate'))(initialDTO);
        return asyncDto;
    }
    async transformEstimateNumberToModel(saleEstimateDTO, oldSaleEstimate) {
        const autoNextNumber = await this.estimateIncrement.getNextEstimateNumber();
        if (saleEstimateDTO.estimateNumber) {
            return saleEstimateDTO.estimateNumber;
        }
        return oldSaleEstimate ? oldSaleEstimate.estimateNumber : autoNextNumber;
    }
};
exports.SaleEstimateDTOTransformer = SaleEstimateDTOTransformer;
exports.SaleEstimateDTOTransformer = SaleEstimateDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [Function, SaleEstimateValidators_service_1.SaleEstimateValidators,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        SaleEstimateIncrement_service_1.SaleEstimateIncrement,
        BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer])
], SaleEstimateDTOTransformer);
//# sourceMappingURL=SaleEstimateDTOTransformer.service.js.map