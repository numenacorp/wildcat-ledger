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
exports.ARAgingSummaryRepository = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Customer_1 = require("../../../Customers/models/Customer");
const SaleInvoice_1 = require("../../../SaleInvoices/models/SaleInvoice");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let ARAgingSummaryRepository = class ARAgingSummaryRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async load() {
        await this.initBaseCurrency();
        await this.initCustomers();
        await this.initOverdueSaleInvoices();
        await this.initCurrentInvoices();
    }
    async initBaseCurrency() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = tenantMetadata.baseCurrency;
    }
    async initCustomers() {
        const customers = this.filter.customersIds.length > 0
            ? await this.customerModel()
                .query()
                .whereIn('id', this.filter.customersIds)
            : await this.customerModel().query();
        this.customers = customers;
    }
    async initOverdueSaleInvoices() {
        const commonQuery = (query) => {
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
        };
        const overdueSaleInvoices = await this.saleInvoiceModel()
            .query()
            .modify('overdueInvoicesFromDate', this.filter.asDate)
            .onBuild(commonQuery);
        this.overdueSaleInvoices = overdueSaleInvoices;
        this.overdueInvoicesByContactId = (0, lodash_1.groupBy)(overdueSaleInvoices, 'customerId');
    }
    async initCurrentInvoices() {
        const commonQuery = (query) => {
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
        };
        const currentInvoices = await this.saleInvoiceModel()
            .query()
            .modify('dueInvoicesFromDate', this.filter.asDate)
            .onBuild(commonQuery);
        this.currentInvoices = currentInvoices;
        this.currentInvoicesByContactId = (0, lodash_1.groupBy)(currentInvoices, 'customerId');
    }
};
exports.ARAgingSummaryRepository = ARAgingSummaryRepository;
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], ARAgingSummaryRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(Customer_1.Customer.name),
    __metadata("design:type", Function)
], ARAgingSummaryRepository.prototype, "customerModel", void 0);
__decorate([
    (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name),
    __metadata("design:type", Function)
], ARAgingSummaryRepository.prototype, "saleInvoiceModel", void 0);
exports.ARAgingSummaryRepository = ARAgingSummaryRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST })
], ARAgingSummaryRepository);
//# sourceMappingURL=ARAgingSummaryRepository.js.map