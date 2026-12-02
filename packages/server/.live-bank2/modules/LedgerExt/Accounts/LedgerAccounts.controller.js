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
exports.LedgerAccountsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerAccounts_service_1 = require("./LedgerAccounts.service");
const Version_dto_1 = require("../common/Version.dto");
const LedgerAccount_dto_1 = require("./LedgerAccount.dto");
let LedgerAccountsController = class LedgerAccountsController {
    constructor(accounts) {
        this.accounts = accounts;
    }
    async list(query) {
        return { data: await this.accounts.list(query) };
    }
    async get(id) {
        return { data: await this.accounts.get(Number(id)) };
    }
    async create(dto, response) {
        const { account, created, replayed } = await this.accounts.create(dto);
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)(account, replayed);
    }
    async createChild(id, dto) {
        return { data: await this.accounts.createChild(Number(id), dto) };
    }
    async edit(id, dto) {
        return { data: await this.accounts.edit(Number(id), dto) };
    }
    async archive(id, dto) {
        return {
            data: await this.accounts.setArchived(Number(id), true, dto?.version),
        };
    }
    async restore(id, dto) {
        return {
            data: await this.accounts.setArchived(Number(id), false, dto?.version),
        };
    }
    async delete(id, version) {
        await this.accounts.delete(Number(id), version);
        return { data: { id: Number(id), deleted: true } };
    }
};
exports.LedgerAccountsController = LedgerAccountsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List the chart of accounts with balances over a range, on either basis',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, type: [LedgerAccount_dto_1.LedgerAccountResponseDto] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerAccount_dto_1.ListLedgerAccountsQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve an account' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "get", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create an account' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerAccount_dto_1.CreateLedgerAccountDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/children'),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Create a child of an account' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerAccount_dto_1.CreateLedgerChildAccountDto]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "createChild", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Rename, renumber or move an account' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerAccount_dto_1.EditLedgerAccountDto]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "edit", null);
__decorate([
    (0, common_1.Post)(':id/archive'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Archive an account and those beneath it: no new lines, still on every report',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "archive", null);
__decorate([
    (0, common_1.Post)(':id/restore'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Restore an archived account and those beneath it' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "restore", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an account' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LedgerAccountsController.prototype, "delete", null);
exports.LedgerAccountsController = LedgerAccountsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Accounts'),
    (0, common_1.Controller)('ledger/accounts'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [LedgerAccounts_service_1.LedgerAccountsService])
], LedgerAccountsController);
//# sourceMappingURL=LedgerAccounts.controller.js.map