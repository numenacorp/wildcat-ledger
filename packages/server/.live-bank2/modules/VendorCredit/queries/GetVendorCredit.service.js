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
exports.GetVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditTransformer_1 = require("./VendorCreditTransformer");
const constants_1 = require("../constants");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const VendorCredit_1 = require("../models/VendorCredit");
const ServiceError_1 = require("../../Items/ServiceError");
let GetVendorCreditService = class GetVendorCreditService {
    constructor(vendorCreditModel, transformer) {
        this.vendorCreditModel = vendorCreditModel;
        this.transformer = transformer;
    }
    async getVendorCredit(vendorCreditId, trx) {
        const vendorCredit = await this.vendorCreditModel()
            .query(trx)
            .findById(vendorCreditId)
            .withGraphFetched('entries.item')
            .withGraphFetched('vendor')
            .withGraphFetched('branch')
            .withGraphFetched('attachments');
        if (!vendorCredit) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_NOT_FOUND);
        }
        return this.transformer.transform(vendorCredit, new VendorCreditTransformer_1.VendorCreditTransformer());
    }
};
exports.GetVendorCreditService = GetVendorCreditService;
exports.GetVendorCreditService = GetVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetVendorCreditService);
//# sourceMappingURL=GetVendorCredit.service.js.map