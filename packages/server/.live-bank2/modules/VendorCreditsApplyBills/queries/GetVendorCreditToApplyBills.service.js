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
exports.GetVendorCreditToApplyBills = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditToApplyBillTransformer_1 = require("./VendorCreditToApplyBillTransformer");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const Bill_1 = require("../../Bills/models/Bill");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetVendorCreditToApplyBills = class GetVendorCreditToApplyBills {
    constructor(transformerService, billModel, vendorCreditModel) {
        this.transformerService = transformerService;
        this.billModel = billModel;
        this.vendorCreditModel = vendorCreditModel;
    }
    async getCreditToApplyBills(vendorCreditId) {
        const vendorCredit = await this.vendorCreditModel()
            .query()
            .findById(vendorCreditId)
            .throwIfNotFound();
        const openBills = await this.billModel()
            .query()
            .where('vendor_id', vendorCredit.vendorId)
            .modify('dueBills')
            .modify('published');
        return this.transformerService.transform(openBills, new VendorCreditToApplyBillTransformer_1.VendorCreditToApplyBillTransformer());
    }
};
exports.GetVendorCreditToApplyBills = GetVendorCreditToApplyBills;
exports.GetVendorCreditToApplyBills = GetVendorCreditToApplyBills = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function, Function])
], GetVendorCreditToApplyBills);
//# sourceMappingURL=GetVendorCreditToApplyBills.service.js.map