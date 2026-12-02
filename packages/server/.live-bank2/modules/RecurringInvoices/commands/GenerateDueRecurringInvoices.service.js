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
var GenerateDueRecurringInvoices_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateDueRecurringInvoices = exports.MAX_CONSECUTIVE_FAILURES = exports.MAX_OCCURRENCES_PER_PROFILE_RUN = exports.MAX_PROFILES_PER_TENANT_RUN = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const GenerateRecurringInvoice_service_1 = require("./GenerateRecurringInvoice.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
exports.MAX_PROFILES_PER_TENANT_RUN = 100;
exports.MAX_OCCURRENCES_PER_PROFILE_RUN = 100;
exports.MAX_CONSECUTIVE_FAILURES = 5;
let GenerateDueRecurringInvoices = GenerateDueRecurringInvoices_1 = class GenerateDueRecurringInvoices {
    constructor(generateRecurringInvoice, tenancyContext, recurringInvoiceModel) {
        this.generateRecurringInvoice = generateRecurringInvoice;
        this.tenancyContext = tenancyContext;
        this.recurringInvoiceModel = recurringInvoiceModel;
        this.logger = new common_1.Logger(GenerateDueRecurringInvoices_1.name);
    }
    async generateDueInvoices() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const dueProfiles = await this.recurringInvoiceModel()
            .query()
            .modify('due', today)
            .orderBy('next_invoice_date', 'ASC')
            .limit(exports.MAX_PROFILES_PER_TENANT_RUN);
        for (const profile of dueProfiles) {
            try {
                await this.generateRecurringInvoice.generateDueInvoices(profile.id, today, exports.MAX_OCCURRENCES_PER_PROFILE_RUN);
            }
            catch (error) {
                await this.handleProfileFailure(profile.id, error);
            }
        }
    }
    async handleProfileFailure(recurringInvoiceId, error) {
        const message = error?.message ||
            error?.errorType ||
            'Failed to generate invoice.';
        this.logger.error(`Recurring invoice ${recurringInvoiceId} failed: ${message}`, error instanceof Error ? error.stack : undefined);
        const profile = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId);
        if (!profile) {
            return;
        }
        const failureCount = Number(profile.failureCount) + 1;
        const shouldPause = failureCount >= exports.MAX_CONSECUTIVE_FAILURES;
        await this.recurringInvoiceModel()
            .query()
            .patchAndFetchById(recurringInvoiceId, {
            failureCount,
            lastError: message,
            status: shouldPause ? RecurringInvoice_types_1.RecurringInvoiceStatus.Paused : profile.status,
        });
    }
};
exports.GenerateDueRecurringInvoices = GenerateDueRecurringInvoices;
exports.GenerateDueRecurringInvoices = GenerateDueRecurringInvoices = GenerateDueRecurringInvoices_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __metadata("design:paramtypes", [GenerateRecurringInvoice_service_1.GenerateRecurringInvoice,
        TenancyContext_service_1.TenancyContext, Function])
], GenerateDueRecurringInvoices);
//# sourceMappingURL=GenerateDueRecurringInvoices.service.js.map