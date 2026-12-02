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
exports.BankRulesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateBankRule_service_1 = require("./commands/CreateBankRule.service");
const DeleteBankRule_service_1 = require("./commands/DeleteBankRule.service");
const EditBankRule_service_1 = require("./commands/EditBankRule.service");
const GetBankRule_service_1 = require("./queries/GetBankRule.service");
const GetBankRules_service_1 = require("./queries/GetBankRules.service");
let BankRulesApplication = class BankRulesApplication {
    constructor(createBankRuleService, editBankRuleService, deleteBankRuleService, getBankRuleService, getBankRulesService) {
        this.createBankRuleService = createBankRuleService;
        this.editBankRuleService = editBankRuleService;
        this.deleteBankRuleService = deleteBankRuleService;
        this.getBankRuleService = getBankRuleService;
        this.getBankRulesService = getBankRulesService;
    }
    createBankRule(createRuleDTO) {
        return this.createBankRuleService.createBankRule(createRuleDTO);
    }
    editBankRule(ruleId, editRuleDTO) {
        return this.editBankRuleService.editBankRule(ruleId, editRuleDTO);
    }
    deleteBankRule(ruleId) {
        return this.deleteBankRuleService.deleteBankRule(ruleId);
    }
    getBankRule(ruleId) {
        return this.getBankRuleService.getBankRule(ruleId);
    }
    getBankRules() {
        return this.getBankRulesService.getBankRules();
    }
};
exports.BankRulesApplication = BankRulesApplication;
exports.BankRulesApplication = BankRulesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBankRule_service_1.CreateBankRuleService,
        EditBankRule_service_1.EditBankRuleService,
        DeleteBankRule_service_1.DeleteBankRuleService,
        GetBankRule_service_1.GetBankRuleService,
        GetBankRules_service_1.GetBankRulesService])
], BankRulesApplication);
//# sourceMappingURL=BankRulesApplication.js.map