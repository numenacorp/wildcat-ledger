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
exports.LedgerTrackingLinksController = exports.LedgerTrackingCategoriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerTrackingCategories_service_1 = require("./LedgerTrackingCategories.service");
const LedgerTrackingLinks_service_1 = require("./LedgerTrackingLinks.service");
const LedgerTracking_dto_1 = require("./LedgerTracking.dto");
let LedgerTrackingCategoriesController = class LedgerTrackingCategoriesController {
    constructor(categories) {
        this.categories = categories;
    }
    async list() {
        return { data: await this.categories.list() };
    }
    async create(dto, response) {
        const { category, created } = await this.categories.create(dto);
        response.status(created ? 201 : 200);
        return { data: category };
    }
    async getByName(name) {
        return { data: await this.categories.getByName(name) };
    }
    async addOption(id, dto, response) {
        const { option, created } = await this.categories.addOption(Number(id), dto);
        response.status(created ? 201 : 200);
        return { data: option };
    }
    async updateOption(id, optionId, dto) {
        return {
            data: await this.categories.updateOption(Number(id), Number(optionId), {
                displayName: dto.displayName,
                active: dto.active,
            }),
        };
    }
};
exports.LedgerTrackingCategoriesController = LedgerTrackingCategoriesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List every tracking category with its options' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerTrackingCategoriesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a tracking category, or add the missing options to the one of that name',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerTracking_dto_1.CreateLedgerTrackingCategoryDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerTrackingCategoriesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('by-name/:name'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a tracking category by its name' }),
    __param(0, (0, common_1.Param)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerTrackingCategoriesController.prototype, "getByName", null);
__decorate([
    (0, common_1.Post)(':id/options'),
    (0, swagger_1.ApiOperation)({
        summary: 'Add an option to a category, or return the one of that name',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerTracking_dto_1.LedgerTrackingOptionDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerTrackingCategoriesController.prototype, "addOption", null);
__decorate([
    (0, common_1.Put)(':id/options/:optionId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Change the name an option is shown under, or archive or restore it',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('optionId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, LedgerTracking_dto_1.RenameLedgerTrackingOptionDto]),
    __metadata("design:returntype", Promise)
], LedgerTrackingCategoriesController.prototype, "updateOption", null);
exports.LedgerTrackingCategoriesController = LedgerTrackingCategoriesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Tracking'),
    (0, common_1.Controller)('ledger/tracking-categories'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [LedgerTrackingCategories_service_1.LedgerTrackingCategoriesService])
], LedgerTrackingCategoriesController);
let LedgerTrackingLinksController = class LedgerTrackingLinksController {
    constructor(links) {
        this.links = links;
    }
    async create(dto) {
        return { data: await this.links.create(dto) };
    }
    async remove(dto) {
        await this.links.remove(dto.ids);
        return { data: null };
    }
};
exports.LedgerTrackingLinksController = LedgerTrackingLinksController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Give lines of journals, bills or invoices tracking options',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerTracking_dto_1.CreateLedgerTrackingLinksDto]),
    __metadata("design:returntype", Promise)
], LedgerTrackingLinksController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('remove'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Remove tracking links by id' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerTracking_dto_1.RemoveLedgerTrackingLinksDto]),
    __metadata("design:returntype", Promise)
], LedgerTrackingLinksController.prototype, "remove", null);
exports.LedgerTrackingLinksController = LedgerTrackingLinksController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Tracking'),
    (0, common_1.Controller)('ledger/tracking-links'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [LedgerTrackingLinks_service_1.LedgerTrackingLinksService])
], LedgerTrackingLinksController);
//# sourceMappingURL=LedgerTracking.controller.js.map