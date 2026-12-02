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
exports.CreateRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const Customer_1 = require("../../Customers/models/Customer");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoiceDTOTransformer_service_1 = require("./RecurringInvoiceDTOTransformer.service");
const RecurringInvoiceValidators_service_1 = require("./RecurringInvoiceValidators.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
let CreateRecurringInvoice = class CreateRecurringInvoice {
    constructor(itemsEntriesService, validators, transformerDTO, tenancyContext, uow, recurringInvoiceModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringInvoiceModel = recurringInvoiceModel;
        this.customerModel = customerModel;
    }
    async createRecurringInvoice(recurringInvoiceDTO) {
        this.validators.validateProfileName(recurringInvoiceDTO.profileName);
        await this.validators.validateInvoiceAutoIncrement();
        this.validators.validateDateRange(recurringInvoiceDTO.startDate, recurringInvoiceDTO.endDate);
        const customer = await this.customerModel()
            .query()
            .findById(recurringInvoiceDTO.customerId)
            .throwIfNotFound();
        this.validators.validateCustomerEmail(customer, recurringInvoiceDTO.deliveryMode ?? RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Draft);
        await this.itemsEntriesService.validateItemsIdsExistance(recurringInvoiceDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(recurringInvoiceDTO.entries);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const nextInvoiceDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringInvoiceDTO.startDate, today, recurringInvoiceDTO.frequency, recurringInvoiceDTO.repeatInterval || 1, recurringInvoiceDTO.endDate);
        if (!nextInvoiceDate) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_END_CONDITION_REACHED);
        }
        const recurringInvoiceObj = await this.transformerDTO.transformDTOToModel(customer, recurringInvoiceDTO, nextInvoiceDate, RecurringInvoice_types_1.RecurringInvoiceStatus.Active);
        return this.uow.withTransaction(async (trx) => {
            const recurringInvoice = await this.recurringInvoiceModel()
                .query(trx)
                .insertGraph(recurringInvoiceObj);
            return this.recurringInvoiceModel()
                .query(trx)
                .findById(recurringInvoice.id)
                .withGraphFetched('entries.item')
                .withGraphFetched('customer')
                .throwIfNotFound();
        });
    }
};
exports.CreateRecurringInvoice = CreateRecurringInvoice;
exports.CreateRecurringInvoice = CreateRecurringInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        RecurringInvoiceValidators_service_1.RecurringInvoiceValidators,
        RecurringInvoiceDTOTransformer_service_1.RecurringInvoiceDTOTransformer,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], CreateRecurringInvoice);
//# sourceMappingURL=CreateRecurringInvoice.service.js.map