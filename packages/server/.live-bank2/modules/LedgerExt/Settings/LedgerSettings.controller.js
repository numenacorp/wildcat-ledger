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
exports.LedgerLockExceptionsController = exports.LedgerSettingsController = exports.CreateLockExceptionDto = exports.UpdateLedgerSettingsDto = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const nestjs_cls_1 = require("nestjs-cls");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
let UpdateLedgerSettingsDto = class UpdateLedgerSettingsDto {
};
exports.UpdateLedgerSettingsDto = UpdateLedgerSettingsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The last locked day, a plain date: nothing dated on or before it can be written. Null clears the lock',
        required: false,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.lockedThrough !== null && dto.lockedThrough !== undefined),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateLedgerSettingsDto.prototype, "lockedThrough", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['accrual', 'cash'], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['accrual', 'cash']),
    __metadata("design:type", String)
], UpdateLedgerSettingsDto.prototype, "reportingBasis", void 0);
exports.UpdateLedgerSettingsDto = UpdateLedgerSettingsDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], UpdateLedgerSettingsDto);
let CreateLockExceptionDto = class CreateLockExceptionDto {
};
exports.CreateLockExceptionDto = CreateLockExceptionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The first day opened, a plain date' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLockExceptionDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last day opened, a plain date' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLockExceptionDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Why the days are opened' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(ExtLock_service_1.LOCK_REASON_MAX_LENGTH),
    __metadata("design:type", String)
], CreateLockExceptionDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the exception ends, a timestamp' }),
    (0, class_validator_1.IsISO8601)({ strict: true }),
    __metadata("design:type", String)
], CreateLockExceptionDto.prototype, "expiresAt", void 0);
exports.CreateLockExceptionDto = CreateLockExceptionDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLockExceptionDto);
let LedgerSettingsController = class LedgerSettingsController {
    constructor(cls, lock, workspaces) {
        this.cls = cls;
        this.lock = lock;
        this.workspaces = workspaces;
    }
    async get() {
        return { data: await this.read() };
    }
    async update(dto) {
        if (dto.lockedThrough !== undefined) {
            await this.lock.setLockedThrough(dto.lockedThrough);
        }
        if (dto.reportingBasis !== undefined) {
            await this.workspaces.setReportingBasis(this.cls.get('organizationId'), dto.reportingBasis);
        }
        return { data: await this.read() };
    }
    async read() {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return {
            lockedThrough: await this.lock.getLockedThrough(),
            reportingBasis: workspace?.reportingBasis ?? 'accrual',
        };
    }
};
exports.LedgerSettingsController = LedgerSettingsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'The last locked day and the reporting basis of the books',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerSettingsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Set the last locked day or the reporting basis' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UpdateLedgerSettingsDto]),
    __metadata("design:returntype", Promise)
], LedgerSettingsController.prototype, "update", null);
exports.LedgerSettingsController = LedgerSettingsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Settings'),
    (0, common_1.Controller)('ledger/settings'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        ExtLock_service_1.ExtLockService,
        LedgerWorkspaces_service_1.LedgerWorkspacesService])
], LedgerSettingsController);
let LedgerLockExceptionsController = class LedgerLockExceptionsController {
    constructor(lock) {
        this.lock = lock;
    }
    async list() {
        return { data: await this.lock.listExceptions() };
    }
    async create(dto) {
        return { data: await this.lock.createException(dto) };
    }
    async revoke(id) {
        return { data: await this.lock.revokeException(id) };
    }
};
exports.LedgerLockExceptionsController = LedgerLockExceptionsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Every lock exception, active or not' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LedgerLockExceptionsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Open a range of locked days until a time, for a correction',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLockExceptionDto]),
    __metadata("design:returntype", Promise)
], LedgerLockExceptionsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/revoke'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'End a lock exception before it expires' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LedgerLockExceptionsController.prototype, "revoke", null);
exports.LedgerLockExceptionsController = LedgerLockExceptionsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Settings'),
    (0, common_1.Controller)('ledger/lock-exceptions'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [ExtLock_service_1.ExtLockService])
], LedgerLockExceptionsController);
//# sourceMappingURL=LedgerSettings.controller.js.map