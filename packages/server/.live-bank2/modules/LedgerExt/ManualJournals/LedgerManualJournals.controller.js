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
exports.LedgerManualJournalsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerManualJournals_service_1 = require("./LedgerManualJournals.service");
const LedgerManualJournal_dto_1 = require("./LedgerManualJournal.dto");
const Version_dto_1 = require("../common/Version.dto");
let LedgerManualJournalsController = class LedgerManualJournalsController {
    constructor(journals) {
        this.journals = journals;
    }
    async create(dto, response) {
        const { journal, created, replayed } = await this.journals.create(dto);
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)(journal, replayed);
    }
    async createBulk(dto) {
        return { data: { journals: await this.journals.createBulk(dto.journals) } };
    }
    list(query) {
        return this.journals.list(query);
    }
    async get(id) {
        return { data: await this.journals.get(Number(id)) };
    }
    async edit(id, dto) {
        return { data: await this.journals.edit(Number(id), dto) };
    }
    async delete(id, version) {
        await this.journals.delete(Number(id), version);
        return { data: { id: Number(id), deleted: true } };
    }
};
exports.LedgerManualJournalsController = LedgerManualJournalsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a published manual journal. A repeat of an external id with the same body answers the journal; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerManualJournal_dto_1.LedgerManualJournalDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerManualJournalsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('bulk'),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Create several manual journals, all or none' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerManualJournal_dto_1.BulkLedgerManualJournalsDto]),
    __metadata("design:returntype", Promise)
], LedgerManualJournalsController.prototype, "createBulk", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List manual journals, oldest first' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerManualJournal_dto_1.ListLedgerManualJournalsQueryDto]),
    __metadata("design:returntype", void 0)
], LedgerManualJournalsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve a manual journal' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerManualJournalsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Replace a manual journal, keeping its id' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerManualJournal_dto_1.LedgerManualJournalDto]),
    __metadata("design:returntype", Promise)
], LedgerManualJournalsController.prototype, "edit", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a manual journal' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LedgerManualJournalsController.prototype, "delete", null);
exports.LedgerManualJournalsController = LedgerManualJournalsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Manual Journals'),
    (0, common_1.Controller)('ledger/manual-journals'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [LedgerManualJournals_service_1.LedgerManualJournalsService])
], LedgerManualJournalsController);
//# sourceMappingURL=LedgerManualJournals.controller.js.map