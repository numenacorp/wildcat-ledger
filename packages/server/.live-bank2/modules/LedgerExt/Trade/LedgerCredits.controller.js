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
exports.LedgerCreditApplicationsController = exports.LedgerCreditNotesController = exports.LedgerVendorCreditsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const Version_dto_1 = require("../common/Version.dto");
const CreditApplications_service_1 = require("./CreditApplications.service");
const LedgerBill_dto_1 = require("./LedgerBill.dto");
const TradeDocuments_service_1 = require("./TradeDocuments.service");
const trade_config_1 = require("./trade.config");
const tradePresenters_1 = require("./tradePresenters");
const vendorCreditInput = (dto) => {
    const { vendorId, vendorExternalId, ...rest } = dto;
    return { ...rest, partyId: vendorId, partyExternalId: vendorExternalId };
};
const creditNoteInput = (dto) => {
    const { customerId, customerExternalId, creditNoteNumber, ...rest } = dto;
    return {
        ...rest,
        partyId: customerId,
        partyExternalId: customerExternalId,
        number: creditNoteNumber,
    };
};
let LedgerVendorCreditsController = class LedgerVendorCreditsController {
    constructor(documents, applications) {
        this.documents = documents;
        this.applications = applications;
    }
    async create(dto, response) {
        const { document, created, replayed } = await this.documents.create(trade_config_1.VENDOR_CREDITS, vendorCreditInput(dto));
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentVendorCredit)(document), replayed);
    }
    async list(query) {
        const { vendorId, ...rest } = query;
        const { data, pagination } = await this.documents.list(trade_config_1.VENDOR_CREDITS, {
            ...rest,
            partyId: vendorId,
        });
        return { data: data.map(tradePresenters_1.presentVendorCredit), pagination };
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentVendorCredit)(await this.documents.get(trade_config_1.VENDOR_CREDITS, Number(id))),
        };
    }
    async edit(id, dto) {
        return {
            data: (0, tradePresenters_1.presentVendorCredit)(await this.documents.edit(trade_config_1.VENDOR_CREDITS, Number(id), vendorCreditInput(dto))),
        };
    }
    async void(id, dto) {
        return {
            data: (0, tradePresenters_1.presentVendorCredit)(await this.documents.void(trade_config_1.VENDOR_CREDITS, Number(id), dto?.version)),
        };
    }
    async apply(id, dto, response) {
        const { billId, ...rest } = dto;
        const { application, replayed } = await this.applications.apply({ config: trade_config_1.VENDOR_CREDITS, id: Number(id) }, { ...rest, documentId: billId }, async () => (0, tradePresenters_1.presentVendorCredit)(await this.documents.get(trade_config_1.VENDOR_CREDITS, Number(id))));
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentApplication)(application), replayed);
    }
};
exports.LedgerVendorCreditsController = LedgerVendorCreditsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a vendor credit, its amounts positive. A repeat of an external id with the same body answers the credit; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerBillDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List vendor credits, oldest first' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerVendorCreditsQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a vendor credit' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace a vendor credit with the one given' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerBillDto]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "edit", null);
__decorate([
    (0, common_1.Post)(':id/void'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Void a vendor credit' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "void", null);
__decorate([
    (0, common_1.Post)(':id/applications'),
    (0, swagger_1.ApiOperation)({
        summary: 'Apply a vendor credit to a bill of the same vendor',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerBillApplicationDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerVendorCreditsController.prototype, "apply", null);
exports.LedgerVendorCreditsController = LedgerVendorCreditsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Vendor Credits'),
    (0, common_1.Controller)('ledger/vendor-credits'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradeDocuments_service_1.TradeDocumentsService,
        CreditApplications_service_1.CreditApplicationsService])
], LedgerVendorCreditsController);
let LedgerCreditNotesController = class LedgerCreditNotesController {
    constructor(documents, applications) {
        this.documents = documents;
        this.applications = applications;
    }
    async create(dto, response) {
        const { document, created, replayed } = await this.documents.create(trade_config_1.CREDIT_NOTES, creditNoteInput(dto));
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentCreditNote)(document), replayed);
    }
    async list(query) {
        const { customerId, ...rest } = query;
        const { data, pagination } = await this.documents.list(trade_config_1.CREDIT_NOTES, {
            ...rest,
            partyId: customerId,
        });
        return { data: data.map(tradePresenters_1.presentCreditNote), pagination };
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentCreditNote)(await this.documents.get(trade_config_1.CREDIT_NOTES, Number(id))),
        };
    }
    async edit(id, dto) {
        return {
            data: (0, tradePresenters_1.presentCreditNote)(await this.documents.edit(trade_config_1.CREDIT_NOTES, Number(id), creditNoteInput(dto))),
        };
    }
    async void(id, dto) {
        return {
            data: (0, tradePresenters_1.presentCreditNote)(await this.documents.void(trade_config_1.CREDIT_NOTES, Number(id), dto?.version)),
        };
    }
    async apply(id, dto, response) {
        const { invoiceId, ...rest } = dto;
        const { application, replayed } = await this.applications.apply({ config: trade_config_1.CREDIT_NOTES, id: Number(id) }, { ...rest, documentId: invoiceId }, async () => (0, tradePresenters_1.presentCreditNote)(await this.documents.get(trade_config_1.CREDIT_NOTES, Number(id))));
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentApplication)(application), replayed);
    }
};
exports.LedgerCreditNotesController = LedgerCreditNotesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a customer credit note, its amounts positive. A repeat of an external id with the same body answers the credit note; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerCreditNoteDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List credit notes, oldest first' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerCreditNotesQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a credit note' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace a credit note with the one given' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerCreditNoteDto]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "edit", null);
__decorate([
    (0, common_1.Post)(':id/void'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Void a credit note' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "void", null);
__decorate([
    (0, common_1.Post)(':id/applications'),
    (0, swagger_1.ApiOperation)({
        summary: 'Apply a credit note to an invoice of the same customer',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerInvoiceApplicationDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerCreditNotesController.prototype, "apply", null);
exports.LedgerCreditNotesController = LedgerCreditNotesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Credit Notes'),
    (0, common_1.Controller)('ledger/credit-notes'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradeDocuments_service_1.TradeDocumentsService,
        CreditApplications_service_1.CreditApplicationsService])
], LedgerCreditNotesController);
let LedgerCreditApplicationsController = class LedgerCreditApplicationsController {
    constructor(applications) {
        this.applications = applications;
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentApplication)(await this.applications.get(Number(id))),
        };
    }
    async delete(id, version) {
        return {
            data: (0, tradePresenters_1.presentApplication)(await this.applications.delete(Number(id), version)),
        };
    }
};
exports.LedgerCreditApplicationsController = LedgerCreditApplicationsController;
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a credit application' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerCreditApplicationsController.prototype, "get", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a credit application' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LedgerCreditApplicationsController.prototype, "delete", null);
exports.LedgerCreditApplicationsController = LedgerCreditApplicationsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Credit Applications'),
    (0, common_1.Controller)('ledger/credit-applications'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    __metadata("design:paramtypes", [CreditApplications_service_1.CreditApplicationsService])
], LedgerCreditApplicationsController);
//# sourceMappingURL=LedgerCredits.controller.js.map