"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankRulesModule = void 0;
const common_1 = require("@nestjs/common");
const CreateBankRule_service_1 = require("./commands/CreateBankRule.service");
const EditBankRule_service_1 = require("./commands/EditBankRule.service");
const DeleteBankRule_service_1 = require("./commands/DeleteBankRule.service");
const GetBankRules_service_1 = require("./queries/GetBankRules.service");
const GetBankRule_service_1 = require("./queries/GetBankRule.service");
const BankRulesApplication_1 = require("./BankRulesApplication");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const BankRuleCondition_1 = require("./models/BankRuleCondition");
const BankRule_1 = require("./models/BankRule");
const BankRules_controller_1 = require("./BankRules.controller");
const UnlinkBankRuleOnDeleteBankRule_1 = require("./events/UnlinkBankRuleOnDeleteBankRule");
const DeleteBankRules_service_1 = require("./commands/DeleteBankRules.service");
const BankingTransactionsRegonize_module_1 = require("../BankingTranasctionsRegonize/BankingTransactionsRegonize.module");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(BankRule_1.BankRule),
    (0, Tenancy_module_1.RegisterTenancyModel)(BankRuleCondition_1.BankRuleCondition),
];
let BankRulesModule = class BankRulesModule {
};
exports.BankRulesModule = BankRulesModule;
exports.BankRulesModule = BankRulesModule = __decorate([
    (0, common_1.Module)({
        controllers: [BankRules_controller_1.BankRulesController],
        imports: [(0, common_1.forwardRef)(() => BankingTransactionsRegonize_module_1.BankingTransactionsRegonizeModule), ...models],
        providers: [
            CreateBankRule_service_1.CreateBankRuleService,
            EditBankRule_service_1.EditBankRuleService,
            DeleteBankRule_service_1.DeleteBankRuleService,
            DeleteBankRules_service_1.DeleteBankRulesService,
            GetBankRule_service_1.GetBankRuleService,
            GetBankRules_service_1.GetBankRulesService,
            BankRulesApplication_1.BankRulesApplication,
            UnlinkBankRuleOnDeleteBankRule_1.UnlinkBankRuleOnDeleteBankRuleSubscriber,
        ],
        exports: [...models, DeleteBankRule_service_1.DeleteBankRuleService, DeleteBankRules_service_1.DeleteBankRulesService],
    })
], BankRulesModule);
//# sourceMappingURL=BankRules.module.js.map