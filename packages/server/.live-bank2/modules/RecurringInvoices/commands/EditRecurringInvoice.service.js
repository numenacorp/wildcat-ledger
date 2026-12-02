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
exports.EditRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Customer_1 = require("../../Customers/models/Customer");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoiceDTOTransformer_service_1 = require("./RecurringInvoiceDTOTransformer.service");
const RecurringInvoiceValidators_service_1 = require("./RecurringInvoiceValidators.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const recurrence_1 = require("../utils/recurrence");
let EditRecurringInvoice = class EditRecurringInvoice {
    constructor(itemsEntriesService, validators, transformerDTO, tenancyContext, uow, recurringInvoiceModel, customerModel) {
        this.itemsEntriesService = itemsEntriesService;
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringInvoiceModel = recurringInvoiceModel;
        this.customerModel = customerModel;
    }
    async editRecurringInvoice(recurringInvoiceId, recurringInvoiceDTO) {
        this.validators.validateProfileName(recurringInvoiceDTO.profileName);
        await this.validators.validateInvoiceAutoIncrement();
        this.validators.validateDateRange(recurringInvoiceDTO.startDate, recurringInvoiceDTO.endDate);
        const oldRecurringInvoice = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId)
            .withGraphFetched('entries')
            .withGraphFetched('customer')
            .throwIfNotFound();
        const customer = await this.customerModel()
            .query()
            .findById(recurringInvoiceDTO.customerId)
            .throwIfNotFound();
        this.validators.validateCustomerEmail(customer, recurringInvoiceDTO.deliveryMode ?? RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Draft);
        await this.itemsEntriesService.validateItemsIdsExistance(recurringInvoiceDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(recurringInvoiceDTO.entries);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const scheduleChanged = oldRecurringInvoice.startDate !== recurringInvoiceDTO.startDate ||
            oldRecurringInvoice.frequency !== recurringInvoiceDTO.frequency ||
            Number(oldRecurringInvoice.repeatInterval) !==
                Number(recurringInvoiceDTO.repeatInterval || 1);
        const previousStatus = oldRecurringInvoice.status;
        let status = previousStatus;
        let nextInvoiceDate = oldRecurringInvoice.nextInvoiceDate;
        if (previousStatus !== RecurringInvoice_types_1.RecurringInvoiceStatus.Paused) {
            if (previousStatus === RecurringInvoice_types_1.RecurringInvoiceStatus.Completed ||
                scheduleChanged ||
                !nextInvoiceDate ||
                nextInvoiceDate < today) {
                nextInvoiceDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringInvoiceDTO.startDate, today, recurringInvoiceDTO.frequency, recurringInvoiceDTO.repeatInterval || 1, recurringInvoiceDTO.endDate);
            }
            if (!nextInvoiceDate) {
                status = RecurringInvoice_types_1.RecurringInvoiceStatus.Completed;
            }
            else {
                status = RecurringInvoice_types_1.RecurringInvoiceStatus.Active;
            }
        }
        const recurringInvoiceObj = await this.transformerDTO.transformDTOToModel(customer, recurringInvoiceDTO, nextInvoiceDate, status);
        recurringInvoiceObj.userId = oldRecurringInvoice.userId;
        recurringInvoiceObj.pdfTemplateId =
            recurringInvoiceDTO.pdfTemplateId ?? oldRecurringInvoice.pdfTemplateId;
        recurringInvoiceObj.branchId =
            recurringInvoiceDTO.branchId ?? oldRecurringInvoice.branchId;
        recurringInvoiceObj.warehouseId =
            recurringInvoiceDTO.warehouseId ?? oldRecurringInvoice.warehouseId;
        recurringInvoiceObj.occurrencesCount = oldRecurringInvoice.occurrencesCount;
        recurringInvoiceObj.lastInvoiceDate = oldRecurringInvoice.lastInvoiceDate;
        recurringInvoiceObj.failureCount = 0;
        recurringInvoiceObj.lastError = null;
        if (status === RecurringInvoice_types_1.RecurringInvoiceStatus.Active &&
            (0, recurrence_1.isScheduleExhausted)({
                endDate: recurringInvoiceDTO.endDate,
                maxOccurrences: recurringInvoiceDTO.maxOccurrences,
                occurrencesCount: recurringInvoiceObj.occurrencesCount,
                nextInvoiceDate,
            })) {
            status = RecurringInvoice_types_1.RecurringInvoiceStatus.Completed;
            recurringInvoiceObj.status = status;
            recurringInvoiceObj.nextInvoiceDate = null;
        }
        return this.uow.withTransaction(async (trx) => {
            const { entries, ...recurringInvoiceFields } = recurringInvoiceObj;
            await this.recurringInvoiceModel()
                .query(trx)
                .patchAndFetchById(recurringInvoiceId, (0, lodash_1.omit)(recurringInvoiceFields, ['id']));
            await oldRecurringInvoice.$relatedQuery('entries', trx).delete();
            if (entries.length) {
                await oldRecurringInvoice.$relatedQuery('entries', trx).insert(entries);
            }
            return this.recurringInvoiceModel()
                .query(trx)
                .findById(recurringInvoiceId)
                .withGraphFetched('entries.item')
                .withGraphFetched('customer')
                .throwIfNotFound();
        });
    }
};
exports.EditRecurringInvoice = EditRecurringInvoice;
exports.EditRecurringInvoice = EditRecurringInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __param(6, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        RecurringInvoiceValidators_service_1.RecurringInvoiceValidators,
        RecurringInvoiceDTOTransformer_service_1.RecurringInvoiceDTOTransformer,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], EditRecurringInvoice);
//# sourceMappingURL=EditRecurringInvoice.service.js.map