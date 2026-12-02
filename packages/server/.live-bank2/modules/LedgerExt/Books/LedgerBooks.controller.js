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
exports.LedgerOpeningBalancesController = exports.LedgerLoansController = exports.LedgerFixedAssetsController = void 0;
const common_1 = require("@nestjs/common");
const Version_dto_1 = require("../common/Version.dto");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerFixedAssets_service_1 = require("./LedgerFixedAssets.service");
const LedgerLoans_service_1 = require("./LedgerLoans.service");
const LedgerOpeningBalances_service_1 = require("./LedgerOpeningBalances.service");
const LedgerBooks_dto_1 = require("./LedgerBooks.dto");
let LedgerFixedAssetsController = class LedgerFixedAssetsController {
    constructor(assets) {
        this.assets = assets;
    }
    async createValueUpdate(dto, response) {
        const { update, replayed } = await this.assets.createValueUpdate(dto);
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)(update, replayed);
    }
    listValueUpdates(page, pageSize, assetId) {
        return this.assets.listValueUpdates({ page, pageSize, assetId });
    }
    async create(dto, response) {
        const { asset, replayed } = await this.assets.create(dto);
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)(asset, replayed);
    }
    list(page, pageSize) {
        return this.assets.list({ page, pageSize });
    }
    async get(id) {
        return { data: await this.assets.get(Number(id)) };
    }
    async edit(id, dto) {
        return { data: await this.assets.edit(Number(id), dto) };
    }
};
exports.LedgerFixedAssetsController = LedgerFixedAssetsController;
__decorate([
    (0, common_1.Post)('value-updates'),
    (0, swagger_1.ApiOperation)({
        summary: 'Record a fall in the value of a fixed asset. A repeat of an external id with the same body answers the update; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBooks_dto_1.CreateLedgerValueUpdateDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerFixedAssetsController.prototype, "createValueUpdate", null);
__decorate([
    (0, common_1.Get)('value-updates'),
    (0, swagger_1.ApiOperation)({ summary: 'List value updates, oldest dated first' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __param(2, (0, common_1.Query)('assetId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], LedgerFixedAssetsController.prototype, "listValueUpdates", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a fixed asset with its own account. A repeat of an external id with the same body answers the asset; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBooks_dto_1.CreateLedgerFixedAssetDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerFixedAssetsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List fixed assets, oldest made first' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], LedgerFixedAssetsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a fixed asset' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerFixedAssetsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Change the fields given of a fixed asset' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBooks_dto_1.EditLedgerFixedAssetDto]),
    __metadata("design:returntype", Promise)
], LedgerFixedAssetsController.prototype, "edit", null);
exports.LedgerFixedAssetsController = LedgerFixedAssetsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Fixed assets'),
    (0, common_1.Controller)('ledger/fixed-assets'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [LedgerFixedAssets_service_1.LedgerFixedAssetsService])
], LedgerFixedAssetsController);
let LedgerLoansController = class LedgerLoansController {
    constructor(loans) {
        this.loans = loans;
    }
    async create(dto, response) {
        const { loan, replayed } = await this.loans.create(dto);
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)(loan, replayed);
    }
    list(page, pageSize) {
        return this.loans.list({ page, pageSize });
    }
    async get(id) {
        return { data: await this.loans.get(Number(id)) };
    }
};
exports.LedgerLoansController = LedgerLoansController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a loan with its own account. A repeat of an external id with the same body answers the loan; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBooks_dto_1.CreateLedgerLoanDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerLoansController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List loans, oldest made first' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], LedgerLoansController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a loan' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerLoansController.prototype, "get", null);
exports.LedgerLoansController = LedgerLoansController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Loans'),
    (0, common_1.Controller)('ledger/loans'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [LedgerLoans_service_1.LedgerLoansService])
], LedgerLoansController);
let LedgerOpeningBalancesController = class LedgerOpeningBalancesController {
    constructor(openings) {
        this.openings = openings;
    }
    async import(dto) {
        return { data: { balances: await this.openings.import(dto) } };
    }
    async list() {
        return { data: { balances: await this.openings.list() } };
    }
    async delete() {
        await this.openings.delete();
        return { data: { balances: [] } };
    }
};
exports.LedgerOpeningBalancesController = LedgerOpeningBalancesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Import the opening balance of each account, all or none',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBooks_dto_1.ImportLedgerOpeningBalancesDto]),
    __metadata("design:returntype", Promise)
], LedgerOpeningBalancesController.prototype, "import", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Read the imported opening balances' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerOpeningBalancesController.prototype, "list", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Take the imported opening balances out of the books',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerOpeningBalancesController.prototype, "delete", null);
exports.LedgerOpeningBalancesController = LedgerOpeningBalancesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Opening balances'),
    (0, common_1.Controller)('ledger/opening-balances'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [LedgerOpeningBalances_service_1.LedgerOpeningBalancesService])
], LedgerOpeningBalancesController);
//# sourceMappingURL=LedgerBooks.controller.js.map