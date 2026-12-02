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
exports.SimulatedBankController = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const swagger_1 = require("@nestjs/swagger");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyGlobal_guard_1 = require("../../Tenancy/TenancyGlobal.guard");
const EnsureUserVerified_guard_1 = require("../../Auth/guards/EnsureUserVerified.guard");
const EnsureTenantIsInitialized_guard_1 = require("../../Tenancy/EnsureTenantIsInitialized.guard");
const EnsureTenantIsSeeded_guards_1 = require("../../Tenancy/EnsureTenantIsSeeded.guards");
const TenancyInitializeModels_guard_1 = require("../../Tenancy/TenancyInitializeModels.guard");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
const SimulatedPlaid_1 = require("../../Plaid/SimulatedPlaid");
const SimulatedBank_dto_1 = require("./SimulatedBank.dto");
let SimulatedBankController = class SimulatedBankController {
    constructor(plaid, config) {
        this.plaid = plaid;
        this.config = config;
    }
    bank() {
        if (this.config.get('plaid.env') !== SimulatedPlaid_1.SIMULATED_PLAID_ENV ||
            !(this.plaid instanceof SimulatedPlaid_1.SimulatedPlaid)) {
            throw new ServiceError_1.ServiceError('not_found', 'The bank is not simulated on this server.', {}, common_1.HttpStatus.NOT_FOUND);
        }
        return this.plaid;
    }
    view(itemId) {
        const feed = this.bank().read(itemId);
        if (!feed) {
            throw new ServiceError_1.ServiceError('simulated_feed_not_found', 'The simulated feed was not found.', { itemId }, common_1.HttpStatus.NOT_FOUND);
        }
        return {
            itemId: feed.item_id,
            publicToken: `simulated-public-${feed.item_id}`,
            institutionId: feed.institution_id,
            institutionName: feed.institution_name,
            accounts: feed.accounts.map((a) => ({
                accountId: a.account_id,
                name: a.name,
                mask: a.mask,
                type: a.type,
                subtype: a.subtype,
                openingBalance: a.opening_balance,
            })),
            lines: feed.transactions.length,
        };
    }
    async get(itemId) {
        return { data: this.view(itemId) };
    }
    async put(itemId, dto) {
        this.bank().put({
            item_id: itemId,
            institution_id: dto.institutionId,
            institution_name: dto.institutionName,
            accounts: dto.accounts.map((a) => ({
                account_id: a.accountId,
                name: a.name,
                mask: a.mask ?? null,
                type: a.type,
                subtype: a.subtype ?? null,
                opening_balance: Number(a.openingBalance ?? 0),
            })),
            transactions: (dto.lines ?? []).map(line),
        });
        return { data: this.view(itemId) };
    }
    async append(itemId, dto) {
        this.bank().append(itemId, dto.lines.map(line));
        return { data: this.view(itemId) };
    }
    async remove(itemId) {
        this.bank().remove(itemId);
        return { data: null };
    }
};
exports.SimulatedBankController = SimulatedBankController;
__decorate([
    (0, common_1.Get)('feeds/:itemId'),
    (0, swagger_1.ApiOperation)({ summary: 'A simulated feed: its accounts and line count' }),
    __param(0, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SimulatedBankController.prototype, "get", null);
__decorate([
    (0, common_1.Put)('feeds/:itemId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Make a simulated feed or replace its institution and accounts; lines given are added to those it holds',
    }),
    __param(0, (0, common_1.Param)('itemId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, SimulatedBank_dto_1.PutSimulatedBankFeedDto]),
    __metadata("design:returntype", Promise)
], SimulatedBankController.prototype, "put", null);
__decorate([
    (0, common_1.Post)('feeds/:itemId/lines'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Add lines to the end of a simulated feed; a line id it already holds is left as it is',
    }),
    __param(0, (0, common_1.Param)('itemId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, SimulatedBank_dto_1.AppendSimulatedBankLinesDto]),
    __metadata("design:returntype", Promise)
], SimulatedBankController.prototype, "append", null);
__decorate([
    (0, common_1.Delete)('feeds/:itemId'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a simulated feed' }),
    __param(0, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SimulatedBankController.prototype, "remove", null);
exports.SimulatedBankController = SimulatedBankController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Simulated bank'),
    (0, common_1.Controller)('ledger/simulated-bank'),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    __param(0, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService])
], SimulatedBankController);
const line = (l) => ({
    transaction_id: l.id,
    account_id: l.accountId,
    date: l.postedOn,
    amount: -Number(l.amount),
    name: l.description,
    merchant_name: l.counterparty ?? null,
});
//# sourceMappingURL=SimulatedBank.controller.js.map