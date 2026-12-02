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
exports.CommandCreditNoteDTOTransform = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const moment = require("moment");
const composeAsync = require("async/compose");
const R = require("ramda");
const constants_1 = require("../constants");
const ServiceError_1 = require("../../Items/ServiceError");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const BrandingTemplateDTOTransformer_1 = require("../../PdfTemplate/BrandingTemplateDTOTransformer");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const CreditNoteAutoIncrement_service_1 = require("./CreditNoteAutoIncrement.service");
let CommandCreditNoteDTOTransform = class CommandCreditNoteDTOTransform {
    constructor(itemsEntriesService, branchDTOTransform, warehouseDTOTransform, brandingTemplatesTransformer, creditNoteAutoIncrement) {
        this.itemsEntriesService = itemsEntriesService;
        this.branchDTOTransform = branchDTOTransform;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.brandingTemplatesTransformer = brandingTemplatesTransformer;
        this.creditNoteAutoIncrement = creditNoteAutoIncrement;
        this.transformCreateEditDTOToModel = async (creditNoteDTO, customerCurrencyCode, oldCreditNote) => {
            const amount = this.itemsEntriesService.getTotalItemsEntries(creditNoteDTO.entries);
            const entries = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex, R.map((entry) => ({
                ...entry,
                referenceType: 'CreditNote',
            })))(creditNoteDTO.entries);
            const autoNextNumber = this.creditNoteAutoIncrement.getNextCreditNumber();
            const creditNoteNumber = creditNoteDTO.creditNoteNumber ||
                oldCreditNote?.creditNoteNumber ||
                autoNextNumber;
            const initialDTO = {
                ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(creditNoteDTO, ['open', 'attachments']), [
                    'creditNoteDate',
                ]),
                creditNoteNumber,
                amount,
                currencyCode: customerCurrencyCode,
                exchangeRate: creditNoteDTO.exchangeRate || 1,
                entries,
                ...(creditNoteDTO.open &&
                    !oldCreditNote?.openedAt && {
                    openedAt: moment().toMySqlDateTime(),
                }),
                ...(!oldCreditNote && {
                    refundedAmount: 0,
                    invoicesAmount: 0,
                }),
            };
            const asyncDto = (await composeAsync((this.branchDTOTransform.transformDTO), (this.warehouseDTOTransform.transformDTO), this.brandingTemplatesTransformer.assocDefaultBrandingTemplate('CreditNote'))(initialDTO));
            return asyncDto;
        };
        this.validateCreditRemainingAmount = (creditNote, amount) => {
            if (creditNote.creditsRemaining < amount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_HAS_NO_REMAINING_AMOUNT);
            }
        };
        this.validateCreditAmountNotBelowUsed = (creditNote, newAmount) => {
            const usedAmount = creditNote.refundedAmount + creditNote.invoicesAmount;
            if (newAmount < usedAmount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_AMOUNT_SMALLER_THAN_USED);
            }
        };
    }
};
exports.CommandCreditNoteDTOTransform = CommandCreditNoteDTOTransform;
exports.CommandCreditNoteDTOTransform = CommandCreditNoteDTOTransform = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer,
        CreditNoteAutoIncrement_service_1.CreditNoteAutoIncrementService])
], CommandCreditNoteDTOTransform);
//# sourceMappingURL=CommandCreditNoteDTOTransform.service.js.map