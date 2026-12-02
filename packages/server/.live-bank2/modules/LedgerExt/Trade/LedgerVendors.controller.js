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
exports.LedgerCustomersController = exports.LedgerVendorsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const ExtParties_service_1 = require("./ExtParties.service");
const LedgerVendor_dto_1 = require("./LedgerVendor.dto");
const Version_dto_1 = require("../common/Version.dto");
let LedgerVendorsController = class LedgerVendorsController {
    constructor(parties) {
        this.parties = parties;
    }
    async create(dto, response) {
        const { party, created, replayed } = await this.parties.create(LedgerExt_constants_1.ExtRecordKind.Vendor, dto);
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)(party, replayed);
    }
    async update(id, dto) {
        const { externalId: _externalId, ...fields } = dto;
        return {
            data: await this.parties.update(LedgerExt_constants_1.ExtRecordKind.Vendor, Number(id), fields),
        };
    }
    async get(id) {
        return { data: await this.parties.get(LedgerExt_constants_1.ExtRecordKind.Vendor, Number(id)) };
    }
};
exports.LedgerVendorsController = LedgerVendorsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a vendor. A repeat of an external id with the same fields answers the vendor; with other fields it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerVendor_dto_1.UpsertLedgerVendorDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerVendorsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace the fields of a vendor' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerVendor_dto_1.UpdateLedgerVendorDto]),
    __metadata("design:returntype", Promise)
], LedgerVendorsController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a vendor' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerVendorsController.prototype, "get", null);
exports.LedgerVendorsController = LedgerVendorsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Vendors'),
    (0, common_1.Controller)('ledger/vendors'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [ExtParties_service_1.ExtPartiesService])
], LedgerVendorsController);
let LedgerCustomersController = class LedgerCustomersController {
    constructor(parties) {
        this.parties = parties;
    }
    async create(dto, response) {
        const { party, created, replayed } = await this.parties.create(LedgerExt_constants_1.ExtRecordKind.Customer, dto);
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)(party, replayed);
    }
    async update(id, dto) {
        const { externalId: _externalId, ...fields } = dto;
        return {
            data: await this.parties.update(LedgerExt_constants_1.ExtRecordKind.Customer, Number(id), fields),
        };
    }
    list(page, pageSize) {
        return this.parties.list(LedgerExt_constants_1.ExtRecordKind.Customer, { page, pageSize });
    }
    async get(id) {
        return { data: await this.parties.get(LedgerExt_constants_1.ExtRecordKind.Customer, Number(id)) };
    }
};
exports.LedgerCustomersController = LedgerCustomersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a customer. A repeat of an external id with the same fields answers the customer; with other fields it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerVendor_dto_1.UpsertLedgerVendorDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerCustomersController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace the fields of a customer' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerVendor_dto_1.UpdateLedgerVendorDto]),
    __metadata("design:returntype", Promise)
], LedgerCustomersController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List customers, in the order they were made' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('pageSize')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], LedgerCustomersController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a customer' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerCustomersController.prototype, "get", null);
exports.LedgerCustomersController = LedgerCustomersController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Customers'),
    (0, common_1.Controller)('ledger/customers'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [ExtParties_service_1.ExtPartiesService])
], LedgerCustomersController);
//# sourceMappingURL=LedgerVendors.controller.js.map