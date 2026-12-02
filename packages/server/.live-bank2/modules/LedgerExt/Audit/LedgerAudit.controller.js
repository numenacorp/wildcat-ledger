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
exports.LedgerAuditController = exports.ListLedgerAuditLogQueryDto = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
let ListLedgerAuditLogQueryDto = class ListLedgerAuditLogQueryDto {
};
exports.ListLedgerAuditLogQueryDto = ListLedgerAuditLogQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Only rows of this kind of record',
        enum: LedgerExt_constants_1.ExtRecordKind,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Object.values(LedgerExt_constants_1.ExtRecordKind)),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'With subject: only rows of the record with this id',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "subjectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Rows written at or after this instant',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)({ strict: true }),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Rows written before this instant',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)({ strict: true }),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], ListLedgerAuditLogQueryDto.prototype, "pageSize", void 0);
exports.ListLedgerAuditLogQueryDto = ListLedgerAuditLogQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerAuditLogQueryDto);
let LedgerAuditController = class LedgerAuditController {
    constructor(audit) {
        this.audit = audit;
    }
    list(query) {
        return this.audit.list({
            ...query,
            from: query.from ? (0, timestamps_1.toInstant)(query.from) : undefined,
            to: query.to ? (0, timestamps_1.toInstant)(query.to) : undefined,
        });
    }
};
exports.LedgerAuditController = LedgerAuditController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Every create, edit, void and delete of the ledger records, newest first, with the record before and after',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListLedgerAuditLogQueryDto]),
    __metadata("design:returntype", void 0)
], LedgerAuditController.prototype, "list", null);
exports.LedgerAuditController = LedgerAuditController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Audit log'),
    (0, common_1.Controller)('ledger/audit-log'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [ExtAudit_service_1.ExtAuditService])
], LedgerAuditController);
//# sourceMappingURL=LedgerAudit.controller.js.map