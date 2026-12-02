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
exports.LedgerBankController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerBank_dto_1 = require("./LedgerBank.dto");
const LedgerBankAccounts_service_1 = require("./LedgerBankAccounts.service");
const LedgerBankLines_service_1 = require("./LedgerBankLines.service");
let LedgerBankController = class LedgerBankController {
    constructor(bankAccounts, lines) {
        this.bankAccounts = bankAccounts;
        this.lines = lines;
    }
    async linkToken(dto) {
        return { data: await this.bankAccounts.linkToken(dto.itemId) };
    }
    async exchange(dto) {
        return { data: await this.bankAccounts.exchange(dto) };
    }
    async unlink(itemId) {
        await this.bankAccounts.unlink(itemId);
        return { data: null };
    }
    async sync() {
        return { data: await this.bankAccounts.syncAll() };
    }
    async accounts() {
        return { data: await this.bankAccounts.list() };
    }
    manualAccounts() {
        return { data: [] };
    }
    async confirm(id) {
        return { data: await this.bankAccounts.confirm(id) };
    }
    async exclude(id) {
        return { data: await this.bankAccounts.exclude(id) };
    }
    async archive(id) {
        return { data: await this.bankAccounts.archive(id) };
    }
    transactions(page, pageSize, categorized, direction, q, from, to, amountMin, amountMax, bankAccountIds, sortBy, order, sync) {
        return this.lines.list({
            page,
            pageSize,
            categorized,
            direction,
            q,
            from,
            to,
            amountMin,
            amountMax,
            bankAccountIds,
            sortBy,
            order,
            sync,
        });
    }
    async categorizeMany(dto) {
        return { data: await this.lines.categorizeMany(dto.lines) };
    }
    async uncategorizeMany(dto) {
        return { data: await this.lines.uncategorizeMany(dto.lineIds) };
    }
    async transaction(id) {
        return { data: await this.lines.get(id) };
    }
    async categorize(id, dto) {
        return { data: await this.lines.categorize(id, dto) };
    }
    async uncategorize(id) {
        return { data: await this.lines.uncategorize(id) };
    }
    async memo(id, dto) {
        return { data: await this.lines.setMemo(id, dto.memo) };
    }
};
exports.LedgerBankController = LedgerBankController;
__decorate([
    (0, common_1.Post)('plaid/link-token'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'A token that opens Plaid Link, to connect a bank or, with an item named, to repair its connection',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBank_dto_1.CreateBankLinkTokenDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "linkToken", null);
__decorate([
    (0, common_1.Post)('plaid/exchange'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Finish a connection made in Plaid Link: its accounts are made and its first lines read',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBank_dto_1.ExchangeBankLinkDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "exchange", null);
__decorate([
    (0, common_1.Post)('plaid/items/:itemId/unlink'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'End a connection and archive its accounts. Their lines stay',
    }),
    __param(0, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "unlink", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Read every connection up to date from its bank' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "sync", null);
__decorate([
    (0, common_1.Get)('accounts'),
    (0, swagger_1.ApiOperation)({ summary: 'List bank accounts, oldest made first' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "accounts", null);
__decorate([
    (0, common_1.Get)('manual-accounts'),
    (0, swagger_1.ApiOperation)({ summary: 'List bank accounts kept by hand: none yet' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LedgerBankController.prototype, "manualAccounts", null);
__decorate([
    (0, common_1.Post)('accounts/:id/confirm'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: "Say an account is the business's: its lines are let through",
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "confirm", null);
__decorate([
    (0, common_1.Post)('accounts/:id/exclude'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: "Say an account is not the business's: its lines stay held back",
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "exclude", null);
__decorate([
    (0, common_1.Post)('accounts/:id/archive'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Hide an account. The lines it has stay' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "archive", null);
__decorate([
    (0, common_1.Get)('transactions'),
    (0, swagger_1.ApiOperation)({
        summary: 'List bank lines of confirmed accounts. Connections not read lately are read from their bank first',
    }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __param(2, (0, common_1.Query)('categorized')),
    __param(3, (0, common_1.Query)('direction')),
    __param(4, (0, common_1.Query)('q')),
    __param(5, (0, common_1.Query)('from')),
    __param(6, (0, common_1.Query)('to')),
    __param(7, (0, common_1.Query)('amountMin')),
    __param(8, (0, common_1.Query)('amountMax')),
    __param(9, (0, common_1.Query)('bankAccountIds')),
    __param(10, (0, common_1.Query)('sortBy')),
    __param(11, (0, common_1.Query)('order')),
    __param(12, (0, common_1.Query)('sync')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], LedgerBankController.prototype, "transactions", null);
__decorate([
    (0, common_1.Post)('transactions/bulk-categorize'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Categorize several lines, all of them or none' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBank_dto_1.BulkCategorizeBankLinesDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "categorizeMany", null);
__decorate([
    (0, common_1.Post)('transactions/bulk-uncategorize'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Uncategorize several lines, all of them or none' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBank_dto_1.BulkUncategorizeBankLinesDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "uncategorizeMany", null);
__decorate([
    (0, common_1.Get)('transactions/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read one bank line' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "transaction", null);
__decorate([
    (0, common_1.Put)('transactions/:id/categorize'),
    (0, swagger_1.ApiOperation)({
        summary: 'Say what a line is: one account, a split over several, or an exclusion. Posts its entry on the day of the line',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, LedgerBank_dto_1.CategorizeBankLineDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "categorize", null);
__decorate([
    (0, common_1.Put)('transactions/:id/uncategorize'),
    (0, swagger_1.ApiOperation)({
        summary: 'Put a line back to be dealt with, taking its entry out',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "uncategorize", null);
__decorate([
    (0, common_1.Put)('transactions/:id/memo'),
    (0, swagger_1.ApiOperation)({ summary: "Set or clear a line's memo" }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, LedgerBank_dto_1.BankLineMemoDto]),
    __metadata("design:returntype", Promise)
], LedgerBankController.prototype, "memo", null);
exports.LedgerBankController = LedgerBankController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Bank'),
    (0, common_1.Controller)('ledger/bank'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [LedgerBankAccounts_service_1.LedgerBankAccountsService,
        LedgerBankLines_service_1.LedgerBankLinesService])
], LedgerBankController);
//# sourceMappingURL=LedgerBank.controller.js.map