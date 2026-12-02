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
exports.TransactionsLockingController = void 0;
const swagger_1 = require("@nestjs/swagger");
const swagger_2 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const CommandTransactionsLockingService_1 = require("./commands/CommandTransactionsLockingService");
const TransactionsLocking_types_1 = require("./types/TransactionsLocking.types");
const QueryTransactionsLocking_1 = require("./queries/QueryTransactionsLocking");
const TransactionsLocking_dto_1 = require("./dtos/TransactionsLocking.dto");
const TransactionLockingResponse_dto_1 = require("./dtos/TransactionLockingResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let TransactionsLockingController = class TransactionsLockingController {
    constructor(transactionsLockingService, queryTransactionsLocking) {
        this.transactionsLockingService = transactionsLockingService;
        this.queryTransactionsLocking = queryTransactionsLocking;
    }
    async commandTransactionsLocking(module, transactionLockingDTO) {
        const transactionMeta = await this.transactionsLockingService.commandTransactionsLocking(module, transactionLockingDTO);
        return {
            message: 'All transactions locking has been submit successfully.',
            data: transactionMeta,
        };
    }
    async cancelTransactionLocking(module, cancelLockingDTO) {
        const data = await this.transactionsLockingService.cancelTransactionLocking(module, cancelLockingDTO);
        return {
            message: 'Transactions locking has been canceled successfully.',
            data,
        };
    }
    async unlockTransactionsLockingBetweenPeriod(module, unlockDTO) {
        const transactionMeta = await this.transactionsLockingService.unlockTransactionsLockingPartially(module, unlockDTO);
        return {
            message: 'Transactions locking has been unlocked partially successfully.',
            data: transactionMeta,
        };
    }
    async cancelPartialUnlocking(module) {
        const transactionMeta = await this.transactionsLockingService.cancelPartialTransactionsUnlock(module);
        return {
            message: 'Partial transaction unlocking has been canceled successfully.',
            data: transactionMeta,
        };
    }
    async getTransactionLockingMetaList() {
        return await this.queryTransactionsLocking.getTransactionsLockingList();
    }
    async getTransactionLockingMeta(module) {
        return await this.queryTransactionsLocking.getTransactionsLockingModuleMeta(module);
    }
};
exports.TransactionsLockingController = TransactionsLockingController;
__decorate([
    (0, common_1.Put)('lock'),
    (0, swagger_1.ApiOperation)({
        summary: 'Lock all transactions for a module or all modules',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The transactions have been successfully locked.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)('module')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, TransactionsLocking_dto_1.TransactionsLockingDto]),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "commandTransactionsLocking", null);
__decorate([
    (0, common_1.Put)('cancel-lock'),
    (0, swagger_1.ApiOperation)({
        summary: 'Cancel all transactions locking for a module or all modules',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The transactions locking has been successfully canceled.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)('module')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, TransactionsLocking_dto_1.CancelTransactionsLockingDto]),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "cancelTransactionLocking", null);
__decorate([
    (0, common_1.Put)('unlock-partial'),
    (0, swagger_1.ApiOperation)({
        summary: 'Partial unlock all transactions locking for a module or all modules',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The transactions have been successfully partially unlocked.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)('module')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "unlockTransactionsLockingBetweenPeriod", null);
__decorate([
    (0, common_1.Put)('cancel-unlock-partial'),
    (0, swagger_1.ApiOperation)({
        summary: 'Cancel partial unlocking all transactions locking for a module or all modules',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The partial transaction unlocking has been successfully canceled.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)('module')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "cancelPartialUnlocking", null);
__decorate([
    (0, common_1.Get)('/'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all transactions locking meta' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The transactions locking meta has been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "getTransactionLockingMetaList", null);
__decorate([
    (0, common_1.Get)(':module'),
    (0, swagger_1.ApiOperation)({ summary: 'Get transactions locking meta for a module' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The module transactions locking meta has been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('module')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransactionsLockingController.prototype, "getTransactionLockingMeta", null);
exports.TransactionsLockingController = TransactionsLockingController = __decorate([
    (0, common_1.Controller)('transactions-locking'),
    (0, swagger_2.ApiTags)('Transactions Locking'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.TransactionsLocking),
    (0, swagger_1.ApiExtraModels)(TransactionLockingResponse_dto_1.TransactionLockingResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [CommandTransactionsLockingService_1.TransactionsLockingService,
        QueryTransactionsLocking_1.QueryTransactionsLocking])
], TransactionsLockingController);
//# sourceMappingURL=TransactionsLocking.controller.js.map