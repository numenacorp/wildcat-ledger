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
exports.ResumeRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoiceValidators_service_1 = require("./RecurringInvoiceValidators.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
let ResumeRecurringInvoice = class ResumeRecurringInvoice {
    constructor(validators, tenancyContext, uow, recurringInvoiceModel, saleInvoiceModel) {
        this.validators = validators;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringInvoiceModel = recurringInvoiceModel;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async resumeRecurringInvoice(recurringInvoiceId) {
        const recurringInvoice = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId)
            .throwIfNotFound();
        this.validators.validateCanResume(recurringInvoice);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        let nextInvoiceDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringInvoice.startDate, today, recurringInvoice.frequency, recurringInvoice.repeatInterval, recurringInvoice.endDate);
        if (!nextInvoiceDate) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_END_CONDITION_REACHED);
        }
        for (let index = 0; index < 10000; index++) {
            const existingInvoice = await this.saleInvoiceModel().query().findOne({
                recurringInvoiceId,
                recurringInvoiceDate: nextInvoiceDate,
            });
            if (!existingInvoice) {
                break;
            }
            nextInvoiceDate = (0, recurrence_1.addOccurrence)(nextInvoiceDate, recurringInvoice.startDate, recurringInvoice.frequency, recurringInvoice.repeatInterval);
            if (recurringInvoice.endDate &&
                nextInvoiceDate > recurringInvoice.endDate) {
                throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_END_CONDITION_REACHED);
            }
        }
        return this.uow.withTransaction(async (trx) => {
            return this.recurringInvoiceModel()
                .query(trx)
                .patchAndFetchById(recurringInvoiceId, {
                status: RecurringInvoice_types_1.RecurringInvoiceStatus.Active,
                nextInvoiceDate,
                failureCount: 0,
                lastError: null,
            });
        });
    }
};
exports.ResumeRecurringInvoice = ResumeRecurringInvoice;
exports.ResumeRecurringInvoice = ResumeRecurringInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __param(4, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [RecurringInvoiceValidators_service_1.RecurringInvoiceValidators,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], ResumeRecurringInvoice);
//# sourceMappingURL=ResumeRecurringInvoice.service.js.map