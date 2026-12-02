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
exports.CustomerBalanceSummaryService = void 0;
const CustomerBalanceSummary_1 = require("./CustomerBalanceSummary");
const CustomerBalanceSummaryRepository_1 = require("./CustomerBalanceSummaryRepository");
const CustomerBalanceSummaryMeta_1 = require("./CustomerBalanceSummaryMeta");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const Ledger_1 = require("../../../Ledger/Ledger");
const events_1 = require("../../../../common/events/events");
const _utils_1 = require("./_utils");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let CustomerBalanceSummaryService = class CustomerBalanceSummaryService {
    constructor(reportRepository, customerBalanceSummaryMeta, eventPublisher, tenancyContext) {
        this.reportRepository = reportRepository;
        this.customerBalanceSummaryMeta = customerBalanceSummaryMeta;
        this.eventPublisher = eventPublisher;
        this.tenancyContext = tenancyContext;
    }
    async getReportCustomersEntries(asDate) {
        const transactions = await this.reportRepository.getCustomersTransactions(asDate);
        const commonProps = { accountNormal: 'debit', date: asDate };
        return transactions.map((trans) => ({
            ...commonProps,
            ...trans,
        }));
    }
    async customerBalanceSummary(query) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const filter = { ...(0, _utils_1.getCustomerBalanceSummaryDefaultQuery)(), ...query };
        const customers = await this.reportRepository.getCustomers(query.customersIds);
        const customersEntries = await this.getReportCustomersEntries(filter.asDate);
        const ledger = new Ledger_1.Ledger(customersEntries);
        const meta = await this.customerBalanceSummaryMeta.meta(filter);
        const report = new CustomerBalanceSummary_1.CustomerBalanceSummaryReport(ledger, customers, filter, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        await this.eventPublisher.emitAsync(events_1.events.reports.onCustomerBalanceSummaryViewed, {
            query,
        });
        return {
            data: report.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.CustomerBalanceSummaryService = CustomerBalanceSummaryService;
exports.CustomerBalanceSummaryService = CustomerBalanceSummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CustomerBalanceSummaryRepository_1.CustomerBalanceSummaryRepository,
        CustomerBalanceSummaryMeta_1.CustomerBalanceSummaryMeta,
        event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext])
], CustomerBalanceSummaryService);
//# sourceMappingURL=CustomerBalanceSummaryService.js.map