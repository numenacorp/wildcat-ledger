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
exports.BankAccountsController = void 0;
const common_1 = require("@nestjs/common");
const BankAccountsApplication_service_1 = require("./BankAccountsApplication.service");
const swagger_1 = require("@nestjs/swagger");
const BankAccountsQuery_dto_1 = require("./dtos/BankAccountsQuery.dto");
const BankAccountResponse_dto_1 = require("./dtos/BankAccountResponse.dto");
let BankAccountsController = class BankAccountsController {
    constructor(bankAccountsApplication) {
        this.bankAccountsApplication = bankAccountsApplication;
    }
    getBankAccounts(filterDto) {
        return this.bankAccountsApplication.getBankAccounts(filterDto);
    }
    getBankAccountSummary(bankAccountId) {
        return this.bankAccountsApplication.getBankAccountSumnmary(bankAccountId);
    }
    async disconnectBankAccount(bankAccountId) {
        return this.bankAccountsApplication.disconnectBankAccount(bankAccountId);
    }
    async refreshBankAccount(bankAccountId) {
        return this.bankAccountsApplication.refreshBankAccount(bankAccountId);
    }
    async pauseBankAccount(bankAccountId) {
        return this.bankAccountsApplication.pauseBankAccount(bankAccountId);
    }
    async resumeBankAccount(bankAccountId) {
        return this.bankAccountsApplication.resumeBankAccount(bankAccountId);
    }
};
exports.BankAccountsController = BankAccountsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the bank accounts.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of bank accounts retrieved successfully.',
        type: [BankAccountResponse_dto_1.BankAccountResponseDto],
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BankAccountsQuery_dto_1.BankAccountsQueryDto]),
    __metadata("design:returntype", void 0)
], BankAccountsController.prototype, "getBankAccounts", null);
__decorate([
    (0, common_1.Get)(':bankAccountId/summary'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the bank account summary.' }),
    __param(0, (0, common_1.Param)('bankAccountId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BankAccountsController.prototype, "getBankAccountSummary", null);
__decorate([
    (0, common_1.Post)(':id/disconnect'),
    (0, swagger_1.ApiOperation)({
        summary: 'Disconnect the bank connection of the given bank account.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank account disconnected successfully.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank account not found.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankAccountsController.prototype, "disconnectBankAccount", null);
__decorate([
    (0, common_1.Post)(':id/refresh'),
    (0, swagger_1.ApiOperation)({
        summary: 'Refresh the bank account transactions.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank account transactions refreshed successfully.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank account not found.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankAccountsController.prototype, "refreshBankAccount", null);
__decorate([
    (0, common_1.Post)(':id/pause'),
    (0, swagger_1.ApiOperation)({
        summary: 'Pause transactions syncing of the given bank account.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank account transactions paused successfully.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank account not found.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankAccountsController.prototype, "pauseBankAccount", null);
__decorate([
    (0, common_1.Post)(':id/resume'),
    (0, swagger_1.ApiOperation)({
        summary: 'Resume transactions syncing of the given bank account.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bank account transactions resumed successfully.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Bank account not found.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankAccountsController.prototype, "resumeBankAccount", null);
exports.BankAccountsController = BankAccountsController = __decorate([
    (0, common_1.Controller)('banking/accounts'),
    (0, swagger_1.ApiTags)('Bank Accounts'),
    __metadata("design:paramtypes", [BankAccountsApplication_service_1.BankAccountsApplication])
], BankAccountsController);
//# sourceMappingURL=BankAccounts.controller.js.map