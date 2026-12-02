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
exports.VendorCreditDTOTransformService = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const R = require("ramda");
const composeAsync = require("async/compose");
const constants_1 = require("../constants");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const VendorCreditAutoIncrement_service_1 = require("./VendorCreditAutoIncrement.service");
const ServiceError_1 = require("../../Items/ServiceError");
const common_1 = require("@nestjs/common");
let VendorCreditDTOTransformService = class VendorCreditDTOTransformService {
    constructor(itemsEntriesService, branchDTOTransform, warehouseDTOTransform, vendorCreditAutoIncrement) {
        this.itemsEntriesService = itemsEntriesService;
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.vendorCreditAutoIncrement = vendorCreditAutoIncrement;
        this.transformCreateEditDTOToModel = async (vendorCreditDTO, vendorCurrencyCode, oldVendorCredit) => {
            const amount = this.itemsEntriesService.getTotalItemsEntries(vendorCreditDTO.entries);
            const entries = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex, R.map((entry) => ({
                referenceType: 'VendorCredit',
                ...entry,
            })))(vendorCreditDTO.entries);
            const autoNextNumber = await this.vendorCreditAutoIncrement.getNextCreditNumber();
            const vendorCreditNumber = vendorCreditDTO.vendorCreditNumber ||
                oldVendorCredit?.vendorCreditNumber ||
                autoNextNumber;
            const initialDTO = {
                ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(vendorCreditDTO, ['open', 'attachments']), [
                    'vendorCreditDate',
                ]),
                amount,
                currencyCode: vendorCurrencyCode,
                exchangeRate: vendorCreditDTO.exchangeRate || 1,
                vendorCreditNumber,
                entries,
                ...(vendorCreditDTO.open &&
                    !oldVendorCredit?.openedAt && {
                    openedAt: moment().toMySqlDateTime(),
                }),
            };
            return composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO))(initialDTO);
        };
        this.validateCreditRemainingAmount = (vendorCredit, amount) => {
            if (vendorCredit.creditsRemaining < amount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_HAS_NO_REMAINING_AMOUNT);
            }
        };
        this.validateCreditAmountNotBelowUsed = (vendorCredit, newAmount) => {
            const usedAmount = vendorCredit.refundedAmount + vendorCredit.invoicedAmount;
            if (newAmount < usedAmount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_AMOUNT_SMALLER_THAN_USED);
            }
        };
    }
};
exports.VendorCreditDTOTransformService = VendorCreditDTOTransformService;
exports.VendorCreditDTOTransformService = VendorCreditDTOTransformService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        VendorCreditAutoIncrement_service_1.VendorCreditAutoIncrementService])
], VendorCreditDTOTransformService);
//# sourceMappingURL=VendorCreditDTOTransform.service.js.map