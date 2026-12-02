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
exports.BankingRecognizedTransactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RecognizedTransactions_application_1 = require("./RecognizedTransactions.application");
const GetRecognizedTransactionResponse_dto_1 = require("./dtos/GetRecognizedTransactionResponse.dto");
let BankingRecognizedTransactionsController = class BankingRecognizedTransactionsController {
    constructor(recognizedTransactionsApplication) {
        this.recognizedTransactionsApplication = recognizedTransactionsApplication;
    }
    async getRecognizedTransaction(recognizedTransactionId) {
        return this.recognizedTransactionsApplication.getRecognizedTransaction(Number(recognizedTransactionId));
    }
    async getRecognizedTransactions(query) {
        return this.recognizedTransactionsApplication.getRecognizedTransactions(query);
    }
};
exports.BankingRecognizedTransactionsController = BankingRecognizedTransactionsController;
__decorate([
    (0, common_1.Get)(':recognizedTransactionId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get recognized transaction' }),
    (0, swagger_1.ApiParam)({
        name: 'recognizedTransactionId',
        description: 'The ID of the recognized transaction',
        type: 'number',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the recognized transaction details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(GetRecognizedTransactionResponse_dto_1.GetRecognizedTransactionResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Recognized transaction not found',
    }),
    __param(0, (0, common_1.Param)('recognizedTransactionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankingRecognizedTransactionsController.prototype, "getRecognizedTransaction", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get a list of recognized transactions' }),
    (0, swagger_1.ApiQuery)({
        name: 'query',
        required: false,
        description: 'Query parameters for filtering recognized transactions',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns a list of recognized transactions',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: {
                                $ref: (0, swagger_1.getSchemaPath)(GetRecognizedTransactionResponse_dto_1.GetRecognizedTransactionResponseDto),
                            },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingRecognizedTransactionsController.prototype, "getRecognizedTransactions", null);
exports.BankingRecognizedTransactionsController = BankingRecognizedTransactionsController = __decorate([
    (0, common_1.Controller)('banking/recognized'),
    (0, swagger_1.ApiTags)('Banking Recognized Transactions'),
    (0, swagger_1.ApiExtraModels)(GetRecognizedTransactionResponse_dto_1.GetRecognizedTransactionResponseDto, PaginatedResults_dto_1.PaginatedResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [RecognizedTransactions_application_1.RecognizedTransactionsApplication])
], BankingRecognizedTransactionsController);
//# sourceMappingURL=BankingRecognizedTransactions.controller.js.map