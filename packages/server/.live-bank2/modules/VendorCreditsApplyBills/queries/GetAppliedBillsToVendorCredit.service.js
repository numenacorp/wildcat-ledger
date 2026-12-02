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
exports.GetAppliedBillsToVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditAppliedBillTransformer_1 = require("./VendorCreditAppliedBillTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const VendorCreditAppliedBill_1 = require("../models/VendorCreditAppliedBill");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
let GetAppliedBillsToVendorCreditService = class GetAppliedBillsToVendorCreditService {
    constructor(transformer, vendorCreditAppliedBillModel, vendorCreditModel) {
        this.transformer = transformer;
        this.vendorCreditAppliedBillModel = vendorCreditAppliedBillModel;
        this.vendorCreditModel = vendorCreditModel;
        this.getAppliedBills = async (vendorCreditId) => {
            const _vendorCredit = await this.vendorCreditModel()
                .query()
                .findById(vendorCreditId)
                .throwIfNotFound();
            const appliedToBills = await this.vendorCreditAppliedBillModel()
                .query()
                .where('vendorCreditId', vendorCreditId)
                .withGraphFetched('bill')
                .withGraphFetched('vendorCredit');
            return this.transformer.transform(appliedToBills, new VendorCreditAppliedBillTransformer_1.VendorCreditAppliedBillTransformer());
        };
    }
};
exports.GetAppliedBillsToVendorCreditService = GetAppliedBillsToVendorCreditService;
exports.GetAppliedBillsToVendorCreditService = GetAppliedBillsToVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(VendorCreditAppliedBill_1.VendorCreditAppliedBill.name)),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function, Function])
], GetAppliedBillsToVendorCreditService);
//# sourceMappingURL=GetAppliedBillsToVendorCredit.service.js.map