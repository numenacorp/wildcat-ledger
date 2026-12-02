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
exports.GetBill = void 0;
const common_1 = require("@nestjs/common");
const BillsValidators_service_1 = require("../commands/BillsValidators.service");
const Bill_transformer_1 = require("./Bill.transformer");
const Bill_1 = require("../models/Bill");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetBill = class GetBill {
    constructor(billModel, transformer, validators) {
        this.billModel = billModel;
        this.transformer = transformer;
        this.validators = validators;
    }
    async getBill(billId) {
        const bill = await this.billModel()
            .query()
            .findById(billId)
            .withGraphFetched('vendor')
            .withGraphFetched('entries.item')
            .withGraphFetched('branch')
            .withGraphFetched('taxes.taxRate')
            .withGraphFetched('attachments');
        this.validators.validateBillExistance(bill);
        return this.transformer.transform(bill, new Bill_transformer_1.BillTransformer());
    }
};
exports.GetBill = GetBill;
exports.GetBill = GetBill = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable,
        BillsValidators_service_1.BillsValidators])
], GetBill);
//# sourceMappingURL=GetBill.js.map