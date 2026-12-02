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
exports.BankingTransactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const BankingTransactionsApplication_service_1 = require("../BankingTransactionsApplication.service");
const CreateBankTransaction_dto_1 = require("../dtos/CreateBankTransaction.dto");
const GetBankTranasctionsQuery_dto_1 = require("../dtos/GetBankTranasctionsQuery.dto");
const BankTransactionResponse_dto_1 = require("../dtos/BankTransactionResponse.dto");
const BankTransactionDetailResponse_dto_1 = require("../dtos/BankTransactionDetailResponse.dto");
const NumberFormatQuery_dto_1 = require("../dtos/NumberFormatQuery.dto");
const PaginatedResults_dto_1 = require("../../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
let BankingTransactionsController = class BankingTransactionsController {
    constructor(bankingTransactionsApplication) {
        this.bankingTransactionsApplication = bankingTransactionsApplication;
    }
    async getBankAccountTransactions(query) {
        return this.bankingTransactionsApplication.getBankAccountTransactions(query);
    }
    async createTransaction(transactionDTO) {
        return this.bankingTransactionsApplication.createTransaction(transactionDTO);
    }
    async deleteTransaction(transactionId) {
        return this.bankingTransactionsApplication.deleteTransaction(Number(transactionId));
    }
    async getTransaction(transactionId) {
        return this.bankingTransactionsApplication.getTransaction(Number(transactionId));
    }
};
exports.BankingTransactionsController = BankingTransactionsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get bank account transactions' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns a list of bank account transactions',
        schema: {
            allOf: [
                {
                    $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto),
                },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(BankTransactionResponse_dto_1.BankTransactionResponseDto) },
                        },
                    },
                },
            ],
        },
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
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetBankTranasctionsQuery_dto_1.GetBankTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], BankingTransactionsController.prototype, "getBankAccountTransactions", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new bank transaction' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The bank transaction has been successfully created',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid input data',
    }),
    (0, swagger_1.ApiBody)({ type: CreateBankTransaction_dto_1.CreateBankTransactionDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBankTransaction_dto_1.CreateBankTransactionDto]),
    __metadata("design:returntype", Promise)
], BankingTransactionsController.prototype, "createTransaction", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a bank transaction' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bank transaction has been successfully deleted',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank transaction not found',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: String,
        description: 'Bank transaction ID',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BankingTransactionsController.prototype, "deleteTransaction", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific bank transaction by ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the bank transaction details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BankTransactionDetailResponse_dto_1.BankTransactionDetailResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank transaction not found',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: String,
        description: 'Bank transaction ID',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BankingTransactionsController.prototype, "getTransaction", null);
exports.BankingTransactionsController = BankingTransactionsController = __decorate([
    (0, common_1.Controller)('banking/transactions'),
    (0, swagger_1.ApiTags)('Banking Transactions'),
    (0, swagger_1.ApiExtraModels)(BankTransactionResponse_dto_1.BankTransactionResponseDto, BankTransactionDetailResponse_dto_1.BankTransactionDetailResponseDto, PaginatedResults_dto_1.PaginatedResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankingTransactionsApplication_service_1.BankingTransactionsApplication])
], BankingTransactionsController);
//# sourceMappingURL=BankingTransactions.controller.js.map