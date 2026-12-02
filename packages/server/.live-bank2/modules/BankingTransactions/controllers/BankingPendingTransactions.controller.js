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
exports.BankingPendingTransactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const PaginatedResults_dto_1 = require("../../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const BankingTransactionsApplication_service_1 = require("../BankingTransactionsApplication.service");
const GetPendingTransactionsQuery_dto_1 = require("../dtos/GetPendingTransactionsQuery.dto");
const GetPendingTransactionResponse_dto_1 = require("../dtos/GetPendingTransactionResponse.dto");
let BankingPendingTransactionsController = class BankingPendingTransactionsController {
    constructor(bankingTransactionsApplication) {
        this.bankingTransactionsApplication = bankingTransactionsApplication;
    }
    async getPendingTransactions(query) {
        return this.bankingTransactionsApplication.getPendingBankAccountTransactions(query);
    }
};
exports.BankingPendingTransactionsController = BankingPendingTransactionsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get pending bank account transactions' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns a list of pending bank account transactions',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(GetPendingTransactionResponse_dto_1.GetPendingTransactionResponseDto) },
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
        name: 'accountId',
        required: false,
        type: Number,
        description: 'Filter by bank account ID',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetPendingTransactionsQuery_dto_1.GetPendingTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], BankingPendingTransactionsController.prototype, "getPendingTransactions", null);
exports.BankingPendingTransactionsController = BankingPendingTransactionsController = __decorate([
    (0, common_1.Controller)('banking/pending'),
    (0, swagger_1.ApiTags)('Banking Pending Transactions'),
    (0, swagger_1.ApiExtraModels)(GetPendingTransactionResponse_dto_1.GetPendingTransactionResponseDto, PaginatedResults_dto_1.PaginatedResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BankingTransactionsApplication_service_1.BankingTransactionsApplication])
], BankingPendingTransactionsController);
//# sourceMappingURL=BankingPendingTransactions.controller.js.map