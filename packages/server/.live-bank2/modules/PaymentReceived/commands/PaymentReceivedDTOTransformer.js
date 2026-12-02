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
exports.PaymentReceiveDTOTransformer = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const composeAsync = require("async/compose");
const PaymentReceivedValidators_service_1 = require("./PaymentReceivedValidators.service");
const PaymentReceivedIncrement_service_1 = require("./PaymentReceivedIncrement.service");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const BrandingTemplateDTOTransformer_1 = require("../../PdfTemplate/BrandingTemplateDTOTransformer");
const PaymentReceived_1 = require("../models/PaymentReceived");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const format_date_fields_1 = require("../../../utils/format-date-fields");
let PaymentReceiveDTOTransformer = class PaymentReceiveDTOTransformer {
    constructor(validators, increments, branchDTOTransform, brandingTemplatesTransformer, paymentReceivedModel) {
        this.validators = validators;
        this.increments = increments;
        this.branchDTOTransform = branchDTOTransform;
        this.brandingTemplatesTransformer = brandingTemplatesTransformer;
        this.paymentReceivedModel = paymentReceivedModel;
    }
    async transformPaymentReceiveDTOToModel(customer, paymentReceiveDTO, oldPaymentReceive) {
        const amount = paymentReceiveDTO.amount ??
            (0, lodash_1.sumBy)(paymentReceiveDTO.entries, 'paymentAmount');
        const autoNextNumber = await this.increments.getNextPaymentReceiveNumber();
        const paymentReceiveNo = paymentReceiveDTO.paymentReceiveNo ||
            oldPaymentReceive?.paymentReceiveNo ||
            autoNextNumber;
        this.validators.validatePaymentNoRequire(paymentReceiveNo);
        const entries = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex)(paymentReceiveDTO.entries);
        const initialDTO = {
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(paymentReceiveDTO, ['entries', 'attachments']), [
                'paymentDate',
            ]),
            amount,
            currencyCode: customer.currencyCode,
            ...(paymentReceiveNo ? { paymentReceiveNo } : {}),
            exchangeRate: paymentReceiveDTO.exchangeRate || 1,
            entries,
        };
        const asyncDto = await composeAsync((this.branchDTOTransform.transformDTO), this.brandingTemplatesTransformer.assocDefaultBrandingTemplate('SaleInvoice'))(initialDTO);
        return asyncDto;
    }
};
exports.PaymentReceiveDTOTransformer = PaymentReceiveDTOTransformer;
exports.PaymentReceiveDTOTransformer = PaymentReceiveDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [PaymentReceivedValidators_service_1.PaymentReceivedValidators,
        PaymentReceivedIncrement_service_1.PaymentReceivedIncrement,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer, Function])
], PaymentReceiveDTOTransformer);
//# sourceMappingURL=PaymentReceivedDTOTransformer.js.map