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
exports.BankingUncategorizedTransactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const GetUncategorizedTransactionsQuery_dto_1 = require("../dtos/GetUncategorizedTransactionsQuery.dto");
const GetAutofillCategorizeTransactionResponse_dto_1 = require("../dtos/GetAutofillCategorizeTransactionResponse.dto");
const BankingTransactionsApplication_service_1 = require("../BankingTransactionsApplication.service");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
let BankingUncategorizedTransactionsController = class BankingUncategorizedTransactionsController {
    constructor(bankingTransactionsApplication) {
        this.bankingTransactionsApplication = bankingTransactionsApplication;
    }
    async getAutofillCategorizeTransaction(uncategorizedTransactionIds) {
        const ids = Array.isArray(uncategorizedTransactionIds)
            ? uncategorizedTransactionIds
            : uncategorizedTransactionIds != null
                ? [uncategorizedTransactionIds]
                : [];
        return this.bankingTransactionsApplication.getAutofillCategorizeTransaction(ids);
    }
    async getBankAccountUncategorizedTransactions(accountId, query) {
        return this.bankingTransactionsApplication.getBankAccountUncategorizedTransactions(accountId, query);
    }
    async getUncategorizedTransaction(uncategorizedTransactionId) {
        return this.bankingTransactionsApplication.getUncategorizedTransaction(Number(uncategorizedTransactionId));
    }
};
exports.BankingUncategorizedTransactionsController = BankingUncategorizedTransactionsController;
__decorate([
    (0, common_1.Get)('autofill'),
    (0, swagger_1.ApiOperation)({ summary: 'Get autofill values for categorize transactions' }),
    (0, swagger_1.ApiQuery)({
        name: 'uncategorizedTransactionIds',
        required: true,
        type: [Number],
        isArray: true,
        description: 'Uncategorized transaction IDs to get autofill for',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns autofill values for categorize transactions',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(GetAutofillCategorizeTransactionResponse_dto_1.GetAutofillCategorizeTransactionResponseDto),
        },
    }),
    __param(0, (0, common_1.Query)('uncategorizedTransactionIds')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingUncategorizedTransactionsController.prototype, "getAutofillCategorizeTransaction", null);
__decorate([
    (0, common_1.Get)('accounts/:accountId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get uncategorized transactions for a specific bank account',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns a list of uncategorized transactions for the specified bank account',
    }),
    (0, swagger_1.ApiParam)({
        name: 'accountId',
        required: true,
        type: Number,
        description: 'Bank account ID',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'pageSize',
        required: false,
        type: Number,
        description: 'Number of items per page',
    }),
    __param(0, (0, common_1.Param)('accountId')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, GetUncategorizedTransactionsQuery_dto_1.GetUncategorizedTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], BankingUncategorizedTransactionsController.prototype, "getBankAccountUncategorizedTransactions", null);
__decorate([
    (0, common_1.Get)(':uncategorizedTransactionId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific uncategorized transaction by ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the uncategorized transaction details',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Uncategorized transaction not found',
    }),
    (0, swagger_1.ApiParam)({
        name: 'uncategorizedTransactionId',
        required: true,
        type: Number,
        description: 'Uncategorized transaction ID',
    }),
    __param(0, (0, common_1.Param)('uncategorizedTransactionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankingUncategorizedTransactionsController.prototype, "getUncategorizedTransaction", null);
exports.BankingUncategorizedTransactionsController = BankingUncategorizedTransactionsController = __decorate([
    (0, common_1.Controller)('banking/uncategorized'),
    (0, swagger_1.ApiTags)('Banking Uncategorized Transactions'),
    (0, swagger_1.ApiExtraModels)(GetAutofillCategorizeTransactionResponse_dto_1.GetAutofillCategorizeTransactionResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankingTransactionsApplication_service_1.BankingTransactionsApplication])
], BankingUncategorizedTransactionsController);
//# sourceMappingURL=BankingUncategorizedTransactions.controller.js.map