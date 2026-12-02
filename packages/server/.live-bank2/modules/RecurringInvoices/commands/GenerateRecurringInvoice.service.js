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
var GenerateRecurringInvoice_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const CreateSaleInvoice_service_1 = require("../../SaleInvoices/commands/CreateSaleInvoice.service");
const SendSaleInvoiceMail_1 = require("../../SaleInvoices/commands/SendSaleInvoiceMail");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
let GenerateRecurringInvoice = GenerateRecurringInvoice_1 = class GenerateRecurringInvoice {
    constructor(createSaleInvoice, sendSaleInvoiceMail, tenancyContext, uow, recurringInvoiceModel, saleInvoiceModel) {
        this.createSaleInvoice = createSaleInvoice;
        this.sendSaleInvoiceMail = sendSaleInvoiceMail;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringInvoiceModel = recurringInvoiceModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.logger = new common_1.Logger(GenerateRecurringInvoice_1.name);
    }
    async generateDueInvoices(recurringInvoiceId, today, limit = 100) {
        let generatedCount = 0;
        for (let index = 0; index < limit; index++) {
            const result = await this.generateScheduledOccurrence(recurringInvoiceId, today);
            if (!result) {
                break;
            }
            if (result.generated) {
                generatedCount++;
            }
        }
        return generatedCount;
    }
    async generateScheduledOccurrence(recurringInvoiceId, today) {
        const result = await this.uow.withTransaction(async (trx) => {
            const recurringInvoice = await this.recurringInvoiceModel()
                .query(trx)
                .findById(recurringInvoiceId)
                .forUpdate()
                .withGraphFetched('entries')
                .throwIfNotFound();
            if (recurringInvoice.status !== RecurringInvoice_types_1.RecurringInvoiceStatus.Active ||
                !recurringInvoice.nextInvoiceDate ||
                recurringInvoice.nextInvoiceDate > today) {
                return null;
            }
            const occurrenceDate = recurringInvoice.nextInvoiceDate;
            const existingInvoice = await this.saleInvoiceModel()
                .query(trx)
                .findOne({
                recurringInvoiceId,
                recurringInvoiceDate: occurrenceDate,
            });
            if (existingInvoice) {
                await this.advanceSchedule(recurringInvoice, occurrenceDate, trx, false);
                return { generated: false };
            }
            const invoiceDTO = this.buildInvoiceDTO(recurringInvoice, occurrenceDate);
            const saleInvoice = await this.createSaleInvoice.createSaleInvoice(invoiceDTO, trx);
            await this.saleInvoiceModel()
                .query(trx)
                .patchAndFetchById(saleInvoice.id, {
                recurringInvoiceId,
                recurringInvoiceDate: occurrenceDate,
            });
            await this.advanceSchedule(recurringInvoice, occurrenceDate, trx, true);
            return {
                generated: true,
                invoiceId: saleInvoice.id,
                invoiceDate: occurrenceDate,
            };
        });
        if (result?.generated && result.invoiceId) {
            await this.sendInvoiceEmailIfNeeded(recurringInvoiceId, result.invoiceId);
        }
        return result;
    }
    async generateNow(recurringInvoiceId) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const saleInvoice = await this.uow.withTransaction(async (trx) => {
            const recurringInvoice = await this.recurringInvoiceModel()
                .query(trx)
                .findById(recurringInvoiceId)
                .forUpdate()
                .withGraphFetched('entries')
                .throwIfNotFound();
            const invoiceDTO = this.buildInvoiceDTO(recurringInvoice, today);
            const invoice = await this.createSaleInvoice.createSaleInvoice(invoiceDTO, trx);
            await this.saleInvoiceModel().query(trx).patchAndFetchById(invoice.id, {
                recurringInvoiceId,
                recurringInvoiceDate: null,
            });
            return invoice;
        });
        await this.sendInvoiceEmailIfNeeded(recurringInvoiceId, saleInvoice.id);
        return saleInvoice;
    }
    buildInvoiceDTO(recurringInvoice, invoiceDate) {
        const dueDate = moment(invoiceDate, recurrence_1.RECURRENCE_DATE_FORMAT)
            .add(Number(recurringInvoice.dueDays) || 0, 'day')
            .format(recurrence_1.RECURRENCE_DATE_FORMAT);
        return {
            customerId: recurringInvoice.customerId,
            invoiceDate,
            dueDate,
            referenceNo: recurringInvoice.referenceNo,
            invoiceMessage: recurringInvoice.invoiceMessage,
            termsConditions: recurringInvoice.termsConditions,
            exchangeRate: recurringInvoice.exchangeRate,
            branchId: recurringInvoice.branchId,
            warehouseId: recurringInvoice.warehouseId,
            pdfTemplateId: recurringInvoice.pdfTemplateId,
            isInclusiveTax: recurringInvoice.isInclusiveTax,
            discount: recurringInvoice.discount,
            discountType: recurringInvoice.discountType,
            adjustment: recurringInvoice.adjustment,
            delivered: false,
            entries: (recurringInvoice.entries || []).map((entry, index) => ({
                index: entry.index ?? index,
                itemId: entry.itemId,
                description: entry.description,
                quantity: entry.quantity,
                rate: entry.rate,
                discount: entry.discount,
                discountType: entry.discountType,
                taxRateId: entry.taxRateId,
                warehouseId: entry.warehouseId,
                sellAccountId: entry.sellAccountId,
                costAccountId: entry.costAccountId,
            })),
        };
    }
    async advanceSchedule(recurringInvoice, occurrenceDate, trx, incrementCount) {
        const occurrencesCount = Number(recurringInvoice.occurrencesCount) + (incrementCount ? 1 : 0);
        let nextInvoiceDate = (0, recurrence_1.addOccurrence)(occurrenceDate, recurringInvoice.startDate, recurringInvoice.frequency, recurringInvoice.repeatInterval);
        const reachedEndDate = !!recurringInvoice.endDate && nextInvoiceDate > recurringInvoice.endDate;
        const reachedMaxOccurrences = recurringInvoice.maxOccurrences != null &&
            occurrencesCount >= Number(recurringInvoice.maxOccurrences);
        const isCompleted = reachedEndDate || reachedMaxOccurrences;
        if (isCompleted) {
            nextInvoiceDate = null;
        }
        await this.recurringInvoiceModel()
            .query(trx)
            .patchAndFetchById(recurringInvoice.id, {
            occurrencesCount,
            lastInvoiceDate: occurrenceDate,
            nextInvoiceDate,
            status: isCompleted
                ? RecurringInvoice_types_1.RecurringInvoiceStatus.Completed
                : RecurringInvoice_types_1.RecurringInvoiceStatus.Active,
            failureCount: 0,
            lastError: null,
        });
    }
    async sendInvoiceEmailIfNeeded(recurringInvoiceId, saleInvoiceId) {
        const recurringInvoice = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId);
        if (!recurringInvoice ||
            recurringInvoice.deliveryMode !== RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Email) {
            return;
        }
        const messageOptions = {
            subject: recurringInvoice.emailSubject || undefined,
            message: recurringInvoice.emailMessage || undefined,
            cc: recurringInvoice.emailCc || undefined,
            bcc: recurringInvoice.emailBcc || undefined,
            attachInvoice: recurringInvoice.attachInvoice ?? true,
        };
        try {
            await this.sendSaleInvoiceMail.triggerMail(saleInvoiceId, messageOptions, {
                attempts: 3,
                backoff: { type: 'exponential', delay: 5000 },
                removeOnComplete: true,
            });
        }
        catch (error) {
            this.logger.error(`Failed to enqueue recurring invoice email for invoice ${saleInvoiceId}`, error instanceof Error ? error.stack : String(error));
            await this.recurringInvoiceModel()
                .query()
                .patchAndFetchById(recurringInvoiceId, {
                lastError: error instanceof Error
                    ? error.message
                    : 'Failed to enqueue invoice email.',
            });
        }
    }
};
exports.GenerateRecurringInvoice = GenerateRecurringInvoice;
exports.GenerateRecurringInvoice = GenerateRecurringInvoice = GenerateRecurringInvoice_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __param(5, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [CreateSaleInvoice_service_1.CreateSaleInvoice,
        SendSaleInvoiceMail_1.SendSaleInvoiceMail,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], GenerateRecurringInvoice);
//# sourceMappingURL=GenerateRecurringInvoice.service.js.map