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
exports.CommandBillPaymentDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const lodash_1 = require("lodash");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
let CommandBillPaymentDTOTransformer = class CommandBillPaymentDTOTransformer {
    constructor(branchDTOTransform) {
        this.branchDTOTransform = branchDTOTransform;
    }
    async transformDTOToModel(billPaymentDTO, vendor, _oldBillPayment) {
        const amount = billPaymentDTO.amount ?? (0, lodash_1.sumBy)(billPaymentDTO.entries, 'paymentAmount');
        const entries = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex)(billPaymentDTO.entries);
        const initialDTO = {
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(billPaymentDTO, ['attachments']), [
                'paymentDate',
            ]),
            amount,
            currencyCode: vendor.currencyCode,
            exchangeRate: billPaymentDTO.exchangeRate || 1,
            entries,
        };
        return R.compose((this.branchDTOTransform.transformDTO))(initialDTO);
    }
};
exports.CommandBillPaymentDTOTransformer = CommandBillPaymentDTOTransformer;
exports.CommandBillPaymentDTOTransformer = CommandBillPaymentDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer])
], CommandBillPaymentDTOTransformer);
//# sourceMappingURL=CommandBillPaymentDTOTransformer.service.js.map