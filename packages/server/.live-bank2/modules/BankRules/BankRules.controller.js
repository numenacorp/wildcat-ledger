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
exports.BankRulesController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const BankRulesApplication_1 = require("./BankRulesApplication");
const BankRule_dto_1 = require("./dtos/BankRule.dto");
const BankRule_dto_2 = require("./dtos/BankRule.dto");
const BankRuleResponse_dto_1 = require("./dtos/BankRuleResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let BankRulesController = class BankRulesController {
    constructor(bankRulesApplication) {
        this.bankRulesApplication = bankRulesApplication;
    }
    async createBankRule(createRuleDTO) {
        return this.bankRulesApplication.createBankRule(createRuleDTO);
    }
    async editBankRule(ruleId, editRuleDTO) {
        return this.bankRulesApplication.editBankRule(ruleId, editRuleDTO);
    }
    async deleteBankRule(ruleId) {
        return this.bankRulesApplication.deleteBankRule(ruleId);
    }
    async getBankRule(ruleId) {
        return this.bankRulesApplication.getBankRule(ruleId);
    }
    async getBankRules() {
        return this.bankRulesApplication.getBankRules();
    }
};
exports.BankRulesController = BankRulesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new bank rule.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The bank rule has been successfully created.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BankRuleResponse_dto_1.BankRuleResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BankRule_dto_1.CreateBankRuleDto]),
    __metadata("design:returntype", Promise)
], BankRulesController.prototype, "createBankRule", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given bank rule.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, BankRule_dto_2.EditBankRuleDto]),
    __metadata("design:returntype", Promise)
], BankRulesController.prototype, "editBankRule", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given bank rule.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank rule has been successfully deleted.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankRulesController.prototype, "deleteBankRule", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bank rule details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank rule details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(BankRuleResponse_dto_1.BankRuleResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankRulesController.prototype, "getBankRule", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the bank rules.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank rules have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(BankRuleResponse_dto_1.BankRuleResponseDto) },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BankRulesController.prototype, "getBankRules", null);
exports.BankRulesController = BankRulesController = __decorate([
    (0, common_1.Controller)('banking/rules'),
    (0, swagger_1.ApiTags)('Bank Rules'),
    (0, swagger_1.ApiExtraModels)(BankRuleResponse_dto_1.BankRuleResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankRulesApplication_1.BankRulesApplication])
], BankRulesController);
//# sourceMappingURL=BankRules.controller.js.map