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
exports.APAgingSummaryRepository = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Bill_1 = require("../../../Bills/models/Bill");
const Vendor_1 = require("../../../Vendors/models/Vendor");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let APAgingSummaryRepository = class APAgingSummaryRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async load() {
        await this.asyncBaseCurrency();
        await this.asyncVendors();
        await this.asyncDueBills();
        await this.asyncOverdueBills();
    }
    async asyncBaseCurrency() {
        const metadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = metadata.baseCurrency;
    }
    async asyncVendors() {
        const vendors = this.filter.vendorsIds.length > 0
            ? await this.vendorModel().query().whereIn('id', this.filter.vendorsIds)
            : await this.vendorModel().query();
        this.vendors = vendors;
    }
    async asyncOverdueBills() {
        const commonQuery = (query) => {
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
        };
        const overdueBills = await this.billModel()
            .query()
            .modify('overdueBillsFromDate', this.filter.asDate)
            .onBuild(commonQuery);
        this.overdueBills = overdueBills;
        this.overdueBillsByVendorId = (0, lodash_1.groupBy)(overdueBills, 'vendorId');
    }
    async asyncDueBills() {
        const commonQuery = (query) => {
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
        };
        const dueBills = await this.billModel()
            .query()
            .modify('dueBillsFromDate', this.filter.asDate)
            .onBuild(commonQuery);
        this.dueBills = dueBills;
        this.dueBillsByVendorId = (0, lodash_1.groupBy)(dueBills, 'vendorId');
    }
};
exports.APAgingSummaryRepository = APAgingSummaryRepository;
__decorate([
    (0, common_1.Inject)(Vendor_1.Vendor.name),
    __metadata("design:type", Function)
], APAgingSummaryRepository.prototype, "vendorModel", void 0);
__decorate([
    (0, common_1.Inject)(Bill_1.Bill.name),
    __metadata("design:type", Function)
], APAgingSummaryRepository.prototype, "billModel", void 0);
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], APAgingSummaryRepository.prototype, "tenancyContext", void 0);
exports.APAgingSummaryRepository = APAgingSummaryRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST })
], APAgingSummaryRepository);
//# sourceMappingURL=APAgingSummaryRepository.js.map