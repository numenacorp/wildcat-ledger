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
exports.GetRefundVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const RefundVendorCreditTransformer_1 = require("../commands/RefundVendorCreditTransformer");
const RefundVendorCredit_1 = require("../models/RefundVendorCredit");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetRefundVendorCreditService = class GetRefundVendorCreditService {
    constructor(transformer, refundVendorCreditModel) {
        this.transformer = transformer;
        this.refundVendorCreditModel = refundVendorCreditModel;
        this.getRefundCreditTransaction = async (refundId) => {
            await this.refundVendorCreditModel()
                .query()
                .findById(refundId)
                .throwIfNotFound();
            const refundVendorTransactions = await this.refundVendorCreditModel()
                .query()
                .findById(refundId)
                .withGraphFetched('vendorCredit')
                .withGraphFetched('depositAccount');
            return this.transformer.transform(refundVendorTransactions, new RefundVendorCreditTransformer_1.RefundVendorCreditTransformer());
        };
    }
};
exports.GetRefundVendorCreditService = GetRefundVendorCreditService;
exports.GetRefundVendorCreditService = GetRefundVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRefundVendorCreditService);
//# sourceMappingURL=GetRefundVendorCredit.service.js.map