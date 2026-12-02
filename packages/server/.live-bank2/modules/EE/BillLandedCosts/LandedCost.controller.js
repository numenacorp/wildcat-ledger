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
exports.BillAllocateLandedCostController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const AllocateBillLandedCost_dto_1 = require("./dtos/AllocateBillLandedCost.dto");
const AllocateLandedCost_service_1 = require("./commands/AllocateLandedCost.service");
const BillAllocatedLandedCostTransactions_service_1 = require("./commands/BillAllocatedLandedCostTransactions.service");
const RevertAllocatedLandedCost_service_1 = require("./commands/RevertAllocatedLandedCost.service");
const LandedCostTransactions_service_1 = require("./commands/LandedCostTransactions.service");
const LandedCostTransactionsQuery_dto_1 = require("./dtos/LandedCostTransactionsQuery.dto");
const BillLandedCostTransaction_dto_1 = require("./dtos/BillLandedCostTransaction.dto");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const LandedCostFeatureGuard_1 = require("./LandedCostFeatureGuard");
const RequireSubscriptionFeature_decorator_1 = require("../../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../../Subscription/SubscriptionFeatures");
let BillAllocateLandedCostController = class BillAllocateLandedCostController {
    constructor(allocateLandedCost, billAllocatedCostTransactions, revertAllocatedLandedCost, landedCostTransactions) {
        this.allocateLandedCost = allocateLandedCost;
        this.billAllocatedCostTransactions = billAllocatedCostTransactions;
        this.revertAllocatedLandedCost = revertAllocatedLandedCost;
        this.landedCostTransactions = landedCostTransactions;
    }
    async getLandedCostTransactions(query) {
        const transactions = await this.landedCostTransactions.getLandedCostTransactions(query);
        return transactions;
    }
    async calculateLandedCost(billId, landedCostDTO) {
        const billLandedCost = await this.allocateLandedCost.allocateLandedCost(landedCostDTO, billId);
        return {
            id: billLandedCost.id,
            message: 'The items cost are located successfully.',
        };
    }
    async deleteAllocatedLandedCost(allocatedLandedCostId) {
        await this.revertAllocatedLandedCost.deleteAllocatedLandedCost(allocatedLandedCostId);
        return {
            id: allocatedLandedCostId,
            message: 'The allocated landed cost are delete successfully.',
        };
    }
    async getBillLandedCostTransactions(billId) {
        const data = await this.billAllocatedCostTransactions.getBillLandedCostTransactions(billId);
        return {
            billId,
            data,
        };
    }
};
exports.BillAllocateLandedCostController = BillAllocateLandedCostController;
__decorate([
    (0, common_1.Get)('/transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get landed cost transactions' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of landed cost transactions.',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LandedCostTransactionsQuery_dto_1.LandedCostTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], BillAllocateLandedCostController.prototype, "getLandedCostTransactions", null);
__decorate([
    (0, common_1.Post)('/bills/:billId/allocate'),
    (0, swagger_1.ApiOperation)({ summary: 'Allocate landed cost to bill items' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Landed cost allocated successfully.',
    }),
    __param(0, (0, common_1.Param)('billId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AllocateBillLandedCost_dto_1.AllocateBillLandedCostDto]),
    __metadata("design:returntype", Promise)
], BillAllocateLandedCostController.prototype, "calculateLandedCost", null);
__decorate([
    (0, common_1.Delete)('/:allocatedLandedCostId'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete allocated landed cost' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Allocated landed cost deleted successfully.',
    }),
    __param(0, (0, common_1.Param)('allocatedLandedCostId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BillAllocateLandedCostController.prototype, "deleteAllocatedLandedCost", null);
__decorate([
    (0, common_1.Get)('/bills/:billId/transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get bill landed cost transactions' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of bill landed cost transactions.',
        schema: {
            type: 'object',
            properties: {
                billId: { type: 'number' },
                data: {
                    type: 'array',
                    items: { $ref: (0, swagger_1.getSchemaPath)(BillLandedCostTransaction_dto_1.BillLandedCostTransactionDto) },
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('billId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BillAllocateLandedCostController.prototype, "getBillLandedCostTransactions", null);
exports.BillAllocateLandedCostController = BillAllocateLandedCostController = __decorate([
    (0, swagger_1.ApiTags)('Landed Cost'),
    (0, common_1.Controller)('landed-cost'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.LandedCost),
    (0, common_1.UseGuards)(LandedCostFeatureGuard_1.LandedCostFeatureGuard),
    (0, swagger_1.ApiExtraModels)(BillLandedCostTransaction_dto_1.BillLandedCostTransactionDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [AllocateLandedCost_service_1.AllocateLandedCostService,
        BillAllocatedLandedCostTransactions_service_1.BillAllocatedLandedCostTransactions,
        RevertAllocatedLandedCost_service_1.RevertAllocatedLandedCost,
        LandedCostTransactions_service_1.LandedCostTranasctions])
], BillAllocateLandedCostController);
//# sourceMappingURL=LandedCost.controller.js.map