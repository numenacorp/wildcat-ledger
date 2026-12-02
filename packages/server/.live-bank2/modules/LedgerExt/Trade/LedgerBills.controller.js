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
exports.LedgerInvoicePaymentsController = exports.LedgerInvoicesController = exports.LedgerBillPaymentsController = exports.LedgerBillsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspace_guard_1 = require("../Workspaces/LedgerWorkspace.guard");
const LedgerBill_dto_1 = require("./LedgerBill.dto");
const TradeDocuments_service_1 = require("./TradeDocuments.service");
const TradePayments_service_1 = require("./TradePayments.service");
const LedgerInvoicePdf_service_1 = require("./LedgerInvoicePdf.service");
const CreditApplications_service_1 = require("./CreditApplications.service");
const trade_config_1 = require("./trade.config");
const trade_constants_1 = require("./trade.constants");
const Version_dto_1 = require("../common/Version.dto");
const tradePresenters_1 = require("./tradePresenters");
const billInput = (dto) => {
    const { vendorId, vendorExternalId, ...rest } = dto;
    return { ...rest, partyId: vendorId, partyExternalId: vendorExternalId };
};
const invoiceInput = (dto) => {
    const { customerId, customerExternalId, invoiceNumber, ...rest } = dto;
    return {
        ...rest,
        partyId: customerId,
        partyExternalId: customerExternalId,
        number: invoiceNumber,
    };
};
let LedgerBillsController = class LedgerBillsController {
    constructor(documents, payments) {
        this.documents = documents;
        this.payments = payments;
    }
    async create(dto, response) {
        const { document, created, replayed } = await this.documents.create(trade_config_1.BILLS, billInput(dto));
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentDocument)(trade_config_1.BILLS, document), replayed);
    }
    async list(query) {
        const { withCredits, ...rest } = query;
        const { data, pagination } = await this.documents.list(trade_config_1.BILLS, rest);
        const page = { data: data.map(tradePresenters_1.presentBill), pagination };
        return withCredits === 'true'
            ? { ...page, credits: await this.credits() }
            : page;
    }
    async credits() {
        const all = { page: 1, pageSize: trade_constants_1.DOCUMENT_LIST_MAX_PAGE_SIZE };
        const [credits, payments] = await Promise.all([
            this.documents.list(trade_config_1.VENDOR_CREDITS, {
                ...all,
                status: 'open,partially_applied',
            }),
            this.payments.list(trade_config_1.BILLS, { ...all, unapplied: 'true' }),
        ]);
        return [
            ...credits.data.map((credit) => ({
                kind: 'vendor_credit',
                id: credit.id,
                on: credit.postedOn,
                unapplied: credit.balance,
                vendor: credit.party,
            })),
            ...payments.data.map((payment) => ({
                kind: 'bill_payment',
                id: payment.id,
                on: payment.paidOn,
                unapplied: payment.unapplied,
                vendor: payment.party,
            })),
        ];
    }
    async get(id) {
        return { data: (0, tradePresenters_1.presentBill)(await this.documents.get(trade_config_1.BILLS, Number(id))) };
    }
    async edit(id, dto) {
        return {
            data: (0, tradePresenters_1.presentBill)(await this.documents.edit(trade_config_1.BILLS, Number(id), billInput(dto))),
        };
    }
    async void(id, dto) {
        return {
            data: (0, tradePresenters_1.presentBill)(await this.documents.void(trade_config_1.BILLS, Number(id), dto?.version)),
        };
    }
};
exports.LedgerBillsController = LedgerBillsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a bill. A repeat of an external id with the same body answers the bill; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerBillDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerBillsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List bills, oldest first' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerBillsQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerBillsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a bill' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerBillsController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace a bill with the one given' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerBillDto]),
    __metadata("design:returntype", Promise)
], LedgerBillsController.prototype, "edit", null);
__decorate([
    (0, common_1.Post)(':id/void'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Void a bill' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerBillsController.prototype, "void", null);
exports.LedgerBillsController = LedgerBillsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Bills'),
    (0, common_1.Controller)('ledger/bills'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradeDocuments_service_1.TradeDocumentsService,
        TradePayments_service_1.TradePaymentsService])
], LedgerBillsController);
let LedgerBillPaymentsController = class LedgerBillPaymentsController {
    constructor(payments, applications) {
        this.payments = payments;
        this.applications = applications;
    }
    async apply(id, dto, response) {
        const { billId, ...rest } = dto;
        const { application, replayed } = await this.applications.apply({ config: trade_config_1.BILLS, id: Number(id) }, { ...rest, documentId: billId }, async () => (0, tradePresenters_1.presentBillPayment)(await this.payments.get(trade_config_1.BILLS, Number(id))));
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentApplication)(application), replayed);
    }
    async create(dto, response) {
        const { allocations, vendorId, ...rest } = dto;
        const { payment, created, replayed } = await this.payments.create(trade_config_1.BILLS, {
            ...rest,
            partyId: vendorId,
            allocations: (allocations ?? []).map((a) => ({
                documentId: a.billId,
                amount: a.amount,
            })),
        });
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentBillPayment)(payment), replayed);
    }
    async list(query) {
        const { vendorId, customerId: _customerId, ...rest } = query;
        const { data, pagination } = await this.payments.list(trade_config_1.BILLS, {
            ...rest,
            partyId: vendorId,
        });
        return { data: data.map(tradePresenters_1.presentBillPayment), pagination };
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentBillPayment)(await this.payments.get(trade_config_1.BILLS, Number(id))),
        };
    }
    async delete(id, version) {
        return {
            data: (0, tradePresenters_1.presentBillPayment)(await this.payments.delete(trade_config_1.BILLS, Number(id), version)),
        };
    }
};
exports.LedgerBillPaymentsController = LedgerBillPaymentsController;
__decorate([
    (0, common_1.Post)(':id/applications'),
    (0, swagger_1.ApiOperation)({
        summary: 'Apply what a bill payment left unapplied to a bill of the same vendor',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerBillApplicationDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerBillPaymentsController.prototype, "apply", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a bill payment. A repeat of an external id with the same body answers the payment; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerBillPaymentDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerBillPaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List bill payments, oldest first; with unapplied=true, those with money left to apply',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerPaymentsQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerBillPaymentsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read a bill payment' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerBillPaymentsController.prototype, "get", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a bill payment' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LedgerBillPaymentsController.prototype, "delete", null);
exports.LedgerBillPaymentsController = LedgerBillPaymentsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Bill Payments'),
    (0, common_1.Controller)('ledger/bill-payments'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradePayments_service_1.TradePaymentsService,
        CreditApplications_service_1.CreditApplicationsService])
], LedgerBillPaymentsController);
let LedgerInvoicesController = class LedgerInvoicesController {
    constructor(documents, pdf) {
        this.documents = documents;
        this.pdf = pdf;
    }
    async pdfLink(id) {
        return { data: await this.pdf.link(Number(id)) };
    }
    async create(dto, response) {
        const { document, created, replayed } = await this.documents.create(trade_config_1.INVOICES, invoiceInput(dto));
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentInvoice)(document), replayed);
    }
    async list(query) {
        const { customerId, ...rest } = query;
        const { data, pagination } = await this.documents.list(trade_config_1.INVOICES, {
            ...rest,
            partyId: customerId,
        });
        return { data: data.map(tradePresenters_1.presentInvoice), pagination };
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentInvoice)(await this.documents.get(trade_config_1.INVOICES, Number(id))),
        };
    }
    async edit(id, dto) {
        return {
            data: (0, tradePresenters_1.presentInvoice)(await this.documents.edit(trade_config_1.INVOICES, Number(id), invoiceInput(dto))),
        };
    }
    async void(id, dto) {
        return {
            data: (0, tradePresenters_1.presentInvoice)(await this.documents.void(trade_config_1.INVOICES, Number(id), dto?.version)),
        };
    }
};
exports.LedgerInvoicesController = LedgerInvoicesController;
__decorate([
    (0, common_1.Get)(':id/pdf'),
    (0, swagger_1.ApiOperation)({ summary: 'Render an invoice and answer a link to the file' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "pdfLink", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create an invoice. A repeat of an external id with the same body answers the invoice; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerInvoiceDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List invoices, oldest first' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerInvoicesQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read an invoice' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Replace an invoice with the one given' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerInvoiceDto]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "edit", null);
__decorate([
    (0, common_1.Post)(':id/void'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Void an invoice' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Version_dto_1.VersionDto]),
    __metadata("design:returntype", Promise)
], LedgerInvoicesController.prototype, "void", null);
exports.LedgerInvoicesController = LedgerInvoicesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Invoices'),
    (0, common_1.Controller)('ledger/invoices'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradeDocuments_service_1.TradeDocumentsService,
        LedgerInvoicePdf_service_1.LedgerInvoicePdfService])
], LedgerInvoicesController);
let LedgerInvoicePaymentsController = class LedgerInvoicePaymentsController {
    constructor(payments, applications) {
        this.payments = payments;
        this.applications = applications;
    }
    async apply(id, dto, response) {
        const { invoiceId, ...rest } = dto;
        const { application, replayed } = await this.applications.apply({ config: trade_config_1.INVOICES, id: Number(id) }, { ...rest, documentId: invoiceId }, async () => (0, tradePresenters_1.presentInvoicePayment)(await this.payments.get(trade_config_1.INVOICES, Number(id))));
        response.status(replayed ? 200 : 201);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentApplication)(application), replayed);
    }
    async create(dto, response) {
        const { allocations, customerId, ...rest } = dto;
        const { payment, created, replayed } = await this.payments.create(trade_config_1.INVOICES, {
            ...rest,
            partyId: customerId,
            allocations: (allocations ?? []).map((a) => ({
                documentId: a.invoiceId ?? null,
                accountId: a.accountId ?? null,
                memo: a.memo ?? null,
                amount: a.amount,
            })),
        });
        response.status(created ? 201 : 200);
        return (0, Version_dto_1.created)((0, tradePresenters_1.presentInvoicePayment)(payment), replayed);
    }
    async list(query) {
        const { customerId, vendorId: _vendorId, ...rest } = query;
        const { data, pagination } = await this.payments.list(trade_config_1.INVOICES, {
            ...rest,
            partyId: customerId,
        });
        return { data: data.map(tradePresenters_1.presentInvoicePayment), pagination };
    }
    async get(id) {
        return {
            data: (0, tradePresenters_1.presentInvoicePayment)(await this.payments.get(trade_config_1.INVOICES, Number(id))),
        };
    }
    async delete(id, version) {
        return {
            data: (0, tradePresenters_1.presentInvoicePayment)(await this.payments.delete(trade_config_1.INVOICES, Number(id), version)),
        };
    }
};
exports.LedgerInvoicePaymentsController = LedgerInvoicePaymentsController;
__decorate([
    (0, common_1.Post)(':id/applications'),
    (0, swagger_1.ApiOperation)({
        summary: 'Apply what an invoice payment left unapplied to an invoice of the same customer',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerBill_dto_1.LedgerInvoiceApplicationDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerInvoicePaymentsController.prototype, "apply", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create an invoice payment. A repeat of an external id with the same body answers the payment; with another body it is refused',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.LedgerInvoicePaymentDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerInvoicePaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List invoice payments, oldest first; with unapplied=true, those with money left to apply',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerBill_dto_1.ListLedgerPaymentsQueryDto]),
    __metadata("design:returntype", Promise)
], LedgerInvoicePaymentsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Read an invoice payment' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerInvoicePaymentsController.prototype, "get", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an invoice payment' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LedgerInvoicePaymentsController.prototype, "delete", null);
exports.LedgerInvoicePaymentsController = LedgerInvoicePaymentsController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Invoice Payments'),
    (0, common_1.Controller)('ledger/invoice-payments'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(LedgerWorkspace_guard_1.LedgerWorkspaceGuard),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    __metadata("design:paramtypes", [TradePayments_service_1.TradePaymentsService,
        CreditApplications_service_1.CreditApplicationsService])
], LedgerInvoicePaymentsController);
//# sourceMappingURL=LedgerBills.controller.js.map