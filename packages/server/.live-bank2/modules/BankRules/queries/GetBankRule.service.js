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
exports.GetBankRuleService = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const BankRule_1 = require("../models/BankRule");
const GetBankRulesTransformer_1 = require("./GetBankRulesTransformer");
let GetBankRuleService = class GetBankRuleService {
    constructor(bankRuleModel, transformer) {
        this.bankRuleModel = bankRuleModel;
        this.transformer = transformer;
    }
    async getBankRule(ruleId) {
        const bankRule = await this.bankRuleModel()
            .query()
            .findById(ruleId)
            .withGraphFetched('conditions')
            .withGraphFetched('assignAccount');
        return this.transformer.transform(bankRule, new GetBankRulesTransformer_1.GetBankRulesTransformer());
    }
};
exports.GetBankRuleService = GetBankRuleService;
exports.GetBankRuleService = GetBankRuleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(BankRule_1.BankRule.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetBankRuleService);
//# sourceMappingURL=GetBankRule.service.js.map