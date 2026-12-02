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
exports.RecurringInvoiceDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const TaxRate_model_1 = require("../../TaxRates/models/TaxRate.model");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Warehouse_model_1 = require("../../Warehouses/models/Warehouse.model");
const Branch_model_1 = require("../../Branches/models/Branch.model");
const WarehousesSettings_1 = require("../../Warehouses/WarehousesSettings");
const BranchesSettings_1 = require("../../Branches/BranchesSettings");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
let RecurringInvoiceDTOTransformer = class RecurringInvoiceDTOTransformer {
    constructor(tenancyContext, warehousesSettings, branchesSettings, taxRateModel, warehouseModel, branchModel) {
        this.tenancyContext = tenancyContext;
        this.warehousesSettings = warehousesSettings;
        this.branchesSettings = branchesSettings;
        this.taxRateModel = taxRateModel;
        this.warehouseModel = warehouseModel;
        this.branchModel = branchModel;
    }
    async transformDTOToModel(customer, recurringInvoiceDTO, nextInvoiceDate, status = RecurringInvoice_types_1.RecurringInvoiceStatus.Active) {
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const entries = await this.transformEntries(recurringInvoiceDTO, customer);
        const branchId = await this.resolveBranchId(recurringInvoiceDTO.branchId);
        const warehouseId = await this.resolveWarehouseId(recurringInvoiceDTO.warehouseId);
        return {
            customerId: customer.id,
            profileName: recurringInvoiceDTO.profileName,
            referenceNo: recurringInvoiceDTO.referenceNo,
            invoiceMessage: recurringInvoiceDTO.invoiceMessage,
            termsConditions: recurringInvoiceDTO.termsConditions,
            currencyCode: customer.currencyCode,
            exchangeRate: recurringInvoiceDTO.exchangeRate || 1,
            discount: recurringInvoiceDTO.discount,
            discountType: recurringInvoiceDTO.discountType,
            adjustment: recurringInvoiceDTO.adjustment,
            isInclusiveTax: recurringInvoiceDTO.isInclusiveTax ?? false,
            branchId,
            warehouseId,
            pdfTemplateId: recurringInvoiceDTO.pdfTemplateId,
            userId: authorizedUser.id,
            status,
            frequency: recurringInvoiceDTO.frequency,
            repeatInterval: recurringInvoiceDTO.repeatInterval || 1,
            startDate: recurringInvoiceDTO.startDate,
            endDate: recurringInvoiceDTO.endDate ?? null,
            maxOccurrences: recurringInvoiceDTO.maxOccurrences ?? null,
            occurrencesCount: 0,
            nextInvoiceDate,
            lastInvoiceDate: null,
            dueDays: recurringInvoiceDTO.dueDays ?? 0,
            deliveryMode: recurringInvoiceDTO.deliveryMode ?? RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Draft,
            emailSubject: recurringInvoiceDTO.emailSubject ?? null,
            emailMessage: recurringInvoiceDTO.emailMessage ?? null,
            emailCc: recurringInvoiceDTO.emailCc ?? null,
            emailBcc: recurringInvoiceDTO.emailBcc ?? null,
            attachInvoice: recurringInvoiceDTO.attachInvoice ?? true,
            failureCount: 0,
            lastError: null,
            entries,
        };
    }
    async resolveBranchId(branchId) {
        if (branchId) {
            return branchId;
        }
        const isBranchesActive = await this.branchesSettings.isMultiBranchesActive();
        if (!isBranchesActive) {
            return undefined;
        }
        const primaryBranch = await this.branchModel()
            .query()
            .modify('isPrimary')
            .first();
        const branch = primaryBranch ??
            (await this.branchModel().query().orderBy('id', 'ASC').first());
        return branch?.id;
    }
    async resolveWarehouseId(warehouseId) {
        if (warehouseId) {
            return warehouseId;
        }
        const isWarehousesActive = await this.warehousesSettings.isMultiWarehousesActive();
        if (!isWarehousesActive) {
            return undefined;
        }
        const primaryWarehouse = await this.warehouseModel()
            .query()
            .modify('isPrimary')
            .first();
        const warehouse = primaryWarehouse ??
            (await this.warehouseModel().query().orderBy('id', 'ASC').first());
        return warehouse?.id;
    }
    async transformEntries(recurringInvoiceDTO, _customer) {
        const taxRateIds = recurringInvoiceDTO.entries
            .map((entry) => entry.taxRateId)
            .filter((taxRateId) => !!taxRateId);
        const taxCodes = recurringInvoiceDTO.entries
            .map((entry) => entry.taxCode)
            .filter((taxCode) => !!taxCode);
        const taxRatesByIds = taxRateIds.length
            ? await this.taxRateModel().query().whereIn('id', taxRateIds)
            : [];
        const taxRatesByCodes = taxCodes.length
            ? await this.taxRateModel().query().whereIn('code', taxCodes)
            : [];
        const taxRatesIdMap = (0, lodash_1.keyBy)(taxRatesByIds, 'id');
        const taxRatesCodeMap = (0, lodash_1.keyBy)(taxRatesByCodes, 'code');
        return recurringInvoiceDTO.entries.map((entry, index) => {
            const taxRate = taxRatesIdMap[entry.taxRateId] ??
                (entry.taxCode ? taxRatesCodeMap[entry.taxCode] : undefined);
            return {
                referenceType: RecurringInvoice_types_1.RECURRING_INVOICE_REFERENCE_TYPE,
                index: entry.index ?? index,
                itemId: entry.itemId,
                description: entry.description,
                quantity: entry.quantity,
                rate: entry.rate,
                discount: entry.discount,
                discountType: entry.discountType,
                taxRateId: entry.taxRateId ?? taxRate?.id,
                taxRate: taxRate?.rate,
                isInclusiveTax: recurringInvoiceDTO.isInclusiveTax,
                warehouseId: entry.warehouseId ?? recurringInvoiceDTO.warehouseId,
                sellAccountId: entry.sellAccountId,
                costAccountId: entry.costAccountId,
            };
        });
    }
};
exports.RecurringInvoiceDTOTransformer = RecurringInvoiceDTOTransformer;
exports.RecurringInvoiceDTOTransformer = RecurringInvoiceDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __param(4, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __param(5, (0, common_1.Inject)(Branch_model_1.Branch.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        WarehousesSettings_1.WarehousesSettings,
        BranchesSettings_1.BranchesSettingsService, Function, Function, Function])
], RecurringInvoiceDTOTransformer);
//# sourceMappingURL=RecurringInvoiceDTOTransformer.service.js.map