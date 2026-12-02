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
exports.BankingMatchingController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const BankingMatchingApplication_1 = require("./BankingMatchingApplication");
const MatchBankTransaction_dto_1 = require("./dtos/MatchBankTransaction.dto");
const GetMatchedTransactionsQuery_dto_1 = require("./dtos/GetMatchedTransactionsQuery.dto");
const GetMatchedTransactionsResponse_dto_1 = require("./dtos/GetMatchedTransactionsResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let BankingMatchingController = class BankingMatchingController {
    constructor(bankingMatchingApplication) {
        this.bankingMatchingApplication = bankingMatchingApplication;
    }
    async getMatchedTransactions(uncategorizedTransactionIds, filter) {
        const ids = (0, lodash_1.castArray)(uncategorizedTransactionIds ?? []).map((id) => Number(id));
        return this.bankingMatchingApplication.getMatchedTransactions(ids, filter);
    }
    async matchTransaction(matchedTransactions) {
        return this.bankingMatchingApplication.matchTransaction(matchedTransactions.uncategorizedTransactions, matchedTransactions.matchedTransactions);
    }
    async unmatchMatchedTransaction(uncategorizedTransactionId) {
        return this.bankingMatchingApplication.unmatchMatchedTransaction(uncategorizedTransactionId);
    }
};
exports.BankingMatchingController = BankingMatchingController;
__decorate([
    (0, common_1.Get)('matched'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the matched transactions.' }),
    (0, swagger_1.ApiQuery)({
        name: 'uncategorizedTransactionIds',
        required: true,
        type: [Number],
        isArray: true,
        description: 'Uncategorized transaction IDs to match',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Matched transactions (perfect and possible matches).',
        schema: { $ref: (0, swagger_1.getSchemaPath)(GetMatchedTransactionsResponse_dto_1.GetMatchedTransactionsResponseDto) },
    }),
    __param(0, (0, common_1.Query)('uncategorizedTransactionIds')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, GetMatchedTransactionsQuery_dto_1.GetMatchedTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], BankingMatchingController.prototype, "getMatchedTransactions", null);
__decorate([
    (0, common_1.Post)('/match'),
    (0, swagger_1.ApiOperation)({ summary: 'Match the given uncategorized transaction.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [MatchBankTransaction_dto_1.MatchBankTransactionDto]),
    __metadata("design:returntype", Promise)
], BankingMatchingController.prototype, "matchTransaction", null);
__decorate([
    (0, common_1.Patch)('/unmatch/:uncategorizedTransactionId'),
    (0, swagger_1.ApiOperation)({ summary: 'Unmatch the given uncategorized transaction.' }),
    __param(0, (0, common_1.Param)('uncategorizedTransactionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankingMatchingController.prototype, "unmatchMatchedTransaction", null);
exports.BankingMatchingController = BankingMatchingController = __decorate([
    (0, common_1.Controller)('banking/matching'),
    (0, swagger_1.ApiTags)('Banking Transactions Matching'),
    (0, swagger_1.ApiExtraModels)(GetMatchedTransactionsResponse_dto_1.GetMatchedTransactionsResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankingMatchingApplication_1.BankingMatchingApplication])
], BankingMatchingController);
//# sourceMappingURL=BankingMatching.controller.js.map