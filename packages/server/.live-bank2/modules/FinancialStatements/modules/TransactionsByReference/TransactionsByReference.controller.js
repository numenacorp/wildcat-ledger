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
exports.TransactionsByReferenceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const TransactionsByReferenceApplication_1 = require("./TransactionsByReferenceApplication");
const TransactionsByReferenceQuery_dto_1 = require("./TransactionsByReferenceQuery.dto");
const TransactionsByReferenceResponse_dto_1 = require("./TransactionsByReferenceResponse.dto");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
let TransactionsByReferenceController = class TransactionsByReferenceController {
    constructor(transactionsByReferenceApp) {
        this.transactionsByReferenceApp = transactionsByReferenceApp;
    }
    async getTransactionsByReference(query) {
        const data = await this.transactionsByReferenceApp.getTransactions(query);
        return data;
    }
};
exports.TransactionsByReferenceController = TransactionsByReferenceController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Transactions by reference',
        schema: { $ref: (0, swagger_1.getSchemaPath)(TransactionsByReferenceResponse_dto_1.TransactionsByReferenceResponseDto) },
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Get transactions by reference' }),
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TransactionsByReferenceQuery_dto_1.TransactionsByReferenceQueryDto]),
    __metadata("design:returntype", Promise)
], TransactionsByReferenceController.prototype, "getTransactionsByReference", null);
exports.TransactionsByReferenceController = TransactionsByReferenceController = __decorate([
    (0, common_1.Controller)('reports/transactions-by-reference'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, swagger_1.ApiExtraModels)(NumberFormatQuery_dto_1.NumberFormatQueryDto, TransactionsByReferenceResponse_dto_1.TransactionsByReferenceResponseDto),
    __metadata("design:paramtypes", [TransactionsByReferenceApplication_1.TransactionsByReferenceApplication])
], TransactionsByReferenceController);
//# sourceMappingURL=TransactionsByReference.controller.js.map