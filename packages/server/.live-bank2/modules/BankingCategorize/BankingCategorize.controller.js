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
exports.BankingCategorizeController = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const BankingCategorize_application_1 = require("./BankingCategorize.application");
const CategorizeBankTransaction_dto_1 = require("./dtos/CategorizeBankTransaction.dto");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let BankingCategorizeController = class BankingCategorizeController {
    constructor(bankingCategorizeApplication) {
        this.bankingCategorizeApplication = bankingCategorizeApplication;
    }
    categorizeTransaction(body) {
        return this.bankingCategorizeApplication.categorizeTransaction((0, lodash_1.castArray)(body.uncategorizedTransactionIds), (0, lodash_1.omit)(body, 'uncategorizedTransactionIds'));
    }
    uncategorizeTransactionsBulk(uncategorizedTransactionIds) {
        const ids = (0, lodash_1.castArray)(uncategorizedTransactionIds).map((id) => Number(id));
        return this.bankingCategorizeApplication.uncategorizeTransactionsBulk(ids);
    }
    uncategorizeTransaction(uncategorizedTransactionId) {
        return this.bankingCategorizeApplication.uncategorizeTransaction(Number(uncategorizedTransactionId));
    }
};
exports.BankingCategorizeController = BankingCategorizeController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Categorize bank transactions.' }),
    (0, swagger_1.ApiBody)({ type: CategorizeBankTransaction_dto_1.CategorizeBankTransactionRouteDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank transactions have been categorized successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CategorizeBankTransaction_dto_1.CategorizeBankTransactionRouteDto]),
    __metadata("design:returntype", void 0)
], BankingCategorizeController.prototype, "categorizeTransaction", null);
__decorate([
    (0, common_1.Delete)('/bulk'),
    (0, swagger_1.ApiOperation)({ summary: 'Uncategorize bank transactions in bulk.' }),
    (0, swagger_1.ApiQuery)({
        name: 'uncategorizedTransactionIds',
        required: true,
        type: [Number],
        isArray: true,
        description: 'Array of uncategorized transaction IDs to uncategorize',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank transactions have been uncategorized successfully.',
    }),
    __param(0, (0, common_1.Query)('uncategorizedTransactionIds')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankingCategorizeController.prototype, "uncategorizeTransactionsBulk", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Uncategorize a bank transaction.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Uncategorized transaction ID to uncategorize',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank transaction has been uncategorized successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BankingCategorizeController.prototype, "uncategorizeTransaction", null);
exports.BankingCategorizeController = BankingCategorizeController = __decorate([
    (0, common_1.Controller)('banking/categorize'),
    (0, swagger_1.ApiTags)('Banking Categorization'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankingCategorize_application_1.BankingCategorizeApplication])
], BankingCategorizeController);
//# sourceMappingURL=BankingCategorize.controller.js.map