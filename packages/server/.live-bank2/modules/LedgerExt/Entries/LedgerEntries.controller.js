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
exports.LedgerEntriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerEntries_service_1 = require("./LedgerEntries.service");
let LedgerEntriesController = class LedgerEntriesController {
    constructor(entries) {
        this.entries = entries;
    }
    feed(page, pageSize, order, basis, sort, includeBeforeStart, from, to) {
        if (sort !== undefined && sort !== 'posted_on') {
            throw new common_1.BadRequestException('Entries are sorted by posted_on only.');
        }
        return this.entries.feed({
            page,
            pageSize,
            order,
            basis,
            includeBeforeStart,
            from,
            to,
        });
    }
    accountLines(id, page, pageSize, basis, includeBeforeStart) {
        return this.entries.accountLines(Number(id), {
            page,
            pageSize,
            basis,
            includeBeforeStart,
        });
    }
};
exports.LedgerEntriesController = LedgerEntriesController;
__decorate([
    (0, common_1.Get)('entries'),
    (0, swagger_1.ApiOperation)({
        summary: 'The ledger entries of every kind of document, newest first',
    }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __param(2, (0, common_1.Query)('order')),
    __param(3, (0, common_1.Query)('basis')),
    __param(4, (0, common_1.Query)('sort')),
    __param(5, (0, common_1.Query)('includeBeforeStart')),
    __param(6, (0, common_1.Query)('from')),
    __param(7, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], LedgerEntriesController.prototype, "feed", null);
__decorate([
    (0, common_1.Get)('accounts/:id/lines'),
    (0, swagger_1.ApiOperation)({ summary: 'The ledger lines on an account, newest first' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('pageSize')),
    __param(3, (0, common_1.Query)('basis')),
    __param(4, (0, common_1.Query)('includeBeforeStart')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], LedgerEntriesController.prototype, "accountLines", null);
exports.LedgerEntriesController = LedgerEntriesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Entries'),
    (0, common_1.Controller)('ledger'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [LedgerEntries_service_1.LedgerEntriesService])
], LedgerEntriesController);
//# sourceMappingURL=LedgerEntries.controller.js.map