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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerInvoicePdfService = exports.INVOICE_PDF_LINK_SECONDS = void 0;
const crypto_1 = require("crypto");
const moment = require("moment-timezone");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_cls_1 = require("nestjs-cls");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const SaleInvoicePdfTemplate_service_1 = require("../../SaleInvoices/queries/SaleInvoicePdfTemplate.service");
const S3_module_1 = require("../../S3/S3.module");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const TradeDocuments_service_1 = require("./TradeDocuments.service");
const trade_config_1 = require("./trade.config");
exports.INVOICE_PDF_LINK_SECONDS = 300;
let LedgerInvoicePdfService = class LedgerInvoicePdfService {
    constructor(cls, config, locator, documents, workspaces) {
        this.cls = cls;
        this.config = config;
        this.locator = locator;
        this.documents = documents;
        this.workspaces = workspaces;
    }
    async link(invoiceId) {
        const invoice = await this.documents.get(trade_config_1.INVOICES, invoiceId);
        const organizationId = this.cls.get('organizationId');
        const workspace = await this.workspaces.findByOrganization(organizationId);
        const money = (amount) => new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: workspace?.baseCurrency || 'USD',
        }).format(Number(amount));
        const day = (date) => date
            ? moment.utc(date, 'YYYY-MM-DD', true).format('MMM D, YYYY')
            : undefined;
        const paid = invoice.payments
            .reduce((sum, payment) => sum + Number(payment.amount), 0)
            .toFixed(2);
        const customer = invoice.party;
        const templates = await this.locator.resolve(SaleInvoicePdfTemplate_service_1.SaleInvoicePdfTemplate);
        const branding = await templates.getInvoicePdfTemplate();
        const html = (0, pdf_templates_1.renderInvoicePaperTemplateHtml)({
            ...branding.attributes,
            invoiceNumber: invoice.number,
            dateIssue: day(invoice.postedOn),
            dueDate: day(invoice.dueOn),
            showDueDate: Boolean(invoice.dueOn),
            total: money(invoice.amount),
            subtotal: money(invoice.amount),
            paymentMade: money(paid),
            dueAmount: money(invoice.balance),
            statement: invoice.note ?? undefined,
            lines: invoice.entries.map((entry) => ({
                item: entry.item ?? entry.account?.name ?? '',
                description: entry.description ?? '',
                rate: money(entry.rate),
                quantity: entry.quantity,
                total: money(entry.amount),
            })),
            taxes: [],
            discount: '',
            showDiscount: false,
            showTermsConditions: false,
            customerAddress: [
                customer?.companyName,
                customer?.individualName,
                customer?.addressString,
            ]
                .filter(Boolean)
                .join('\n'),
        });
        const chromium = await this.locator.resolve(ChromiumlyTenancy_service_1.ChromiumlyTenancy);
        const buffer = await chromium.convertHtmlContent(html);
        const fileName = `Invoice-${invoice.number ?? invoice.id}.pdf`;
        const bucket = this.config.get('s3')?.bucket;
        const key = `ledger/${organizationId}/invoices/${invoice.id}-${(0, crypto_1.randomBytes)(8).toString('hex')}.pdf`;
        const s3 = this.locator.get(S3_module_1.S3_CLIENT);
        await s3.send(new client_s3_1.PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: buffer,
            ContentType: 'application/pdf',
        }));
        const url = await (0, s3_request_presigner_1.getSignedUrl)(s3, new client_s3_1.GetObjectCommand({
            Bucket: bucket,
            Key: key,
            ResponseContentDisposition: `attachment; filename="${fileName.replace(/[^\w.-]/g, '_')}"`,
            ResponseContentType: 'application/pdf',
        }), { expiresIn: exports.INVOICE_PDF_LINK_SECONDS });
        return { url, fileName };
    }
};
exports.LedgerInvoicePdfService = LedgerInvoicePdfService;
exports.LedgerInvoicePdfService = LedgerInvoicePdfService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        config_1.ConfigService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        TradeDocuments_service_1.TradeDocumentsService,
        LedgerWorkspaces_service_1.LedgerWorkspacesService])
], LedgerInvoicePdfService);
//# sourceMappingURL=LedgerInvoicePdf.service.js.map