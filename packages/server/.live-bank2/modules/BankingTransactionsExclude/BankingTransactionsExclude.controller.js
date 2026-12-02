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
exports.BankingTransactionsExcludeController = void 0;
const common_1 = require("@nestjs/common");
const ExcludeBankTransactionsApplication_1 = require("./ExcludeBankTransactionsApplication");
const swagger_1 = require("@nestjs/swagger");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const GetExcludedBankTransactionResponse_dto_1 = require("./dtos/GetExcludedBankTransactionResponse.dto");
const ExcludeBankTransactionsBulk_dto_1 = require("./dtos/ExcludeBankTransactionsBulk.dto");
const GetExcludedBankTransactionsQuery_dto_1 = require("./dtos/GetExcludedBankTransactionsQuery.dto");
let BankingTransactionsExcludeController = class BankingTransactionsExcludeController {
    constructor(excludeBankTransactionsApplication) {
        this.excludeBankTransactionsApplication = excludeBankTransactionsApplication;
    }
    excludeBankTransactions(body) {
        return this.excludeBankTransactionsApplication.excludeBankTransactions(body.ids);
    }
    unexcludeBankTransactions(body) {
        return this.excludeBankTransactionsApplication.unexcludeBankTransactions(body.ids);
    }
    getExcludedBankTransactions(query) {
        return this.excludeBankTransactionsApplication.getExcludedBankTransactions(query);
    }
    excludeBankTransaction(id) {
        return this.excludeBankTransactionsApplication.excludeBankTransaction(Number(id));
    }
    unexcludeBankTransaction(id) {
        return this.excludeBankTransactionsApplication.unexcludeBankTransaction(Number(id));
    }
};
exports.BankingTransactionsExcludeController = BankingTransactionsExcludeController;
__decorate([
    (0, common_1.Put)('bulk'),
    (0, swagger_1.ApiOperation)({ summary: 'Exclude the given bank transactions.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank transactions excluded successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExcludeBankTransactionsBulk_dto_1.ExcludeBankTransactionsBulkDto]),
    __metadata("design:returntype", void 0)
], BankingTransactionsExcludeController.prototype, "excludeBankTransactions", null);
__decorate([
    (0, common_1.Delete)('bulk'),
    (0, swagger_1.ApiOperation)({ summary: 'Unexclude the given bank transactions.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank transactions unexcluded successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExcludeBankTransactionsBulk_dto_1.ExcludeBankTransactionsBulkDto]),
    __metadata("design:returntype", void 0)
], BankingTransactionsExcludeController.prototype, "unexcludeBankTransactions", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the excluded bank transactions.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The excluded bank transactions has been retrieved successfully.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: {
                                $ref: (0, swagger_1.getSchemaPath)(GetExcludedBankTransactionResponse_dto_1.GetExcludedBankTransactionResponseDto),
                            },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetExcludedBankTransactionsQuery_dto_1.GetExcludedBankTransactionsQueryDto]),
    __metadata("design:returntype", void 0)
], BankingTransactionsExcludeController.prototype, "getExcludedBankTransactions", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Exclude the given bank transaction.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BankingTransactionsExcludeController.prototype, "excludeBankTransaction", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Unexclude the given bank transaction.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BankingTransactionsExcludeController.prototype, "unexcludeBankTransaction", null);
exports.BankingTransactionsExcludeController = BankingTransactionsExcludeController = __decorate([
    (0, common_1.Controller)('banking/exclude'),
    (0, swagger_1.ApiTags)('Banking Transactions'),
    (0, swagger_1.ApiExtraModels)(GetExcludedBankTransactionResponse_dto_1.GetExcludedBankTransactionResponseDto, ExcludeBankTransactionsBulk_dto_1.ExcludeBankTransactionsBulkDto, PaginatedResults_dto_1.PaginatedResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [ExcludeBankTransactionsApplication_1.ExcludeBankTransactionsApplication])
], BankingTransactionsExcludeController);
//# sourceMappingURL=BankingTransactionsExclude.controller.js.map