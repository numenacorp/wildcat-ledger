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
exports.EditVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const VendorCredit_1 = require("../models/VendorCredit");
const Contact_1 = require("../../Contacts/models/Contact");
const events_1 = require("../../../common/events/events");
const VendorCreditDTOTransform_service_1 = require("./VendorCreditDTOTransform.service");
let EditVendorCreditService = class EditVendorCreditService {
    constructor(eventPublisher, uow, itemsEntriesService, vendorCreditDTOTransform, vendorCreditModel, contactModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.itemsEntriesService = itemsEntriesService;
        this.vendorCreditDTOTransform = vendorCreditDTOTransform;
        this.vendorCreditModel = vendorCreditModel;
        this.contactModel = contactModel;
        this.editVendorCredit = async (vendorCreditId, vendorCreditDTO, trx) => {
            return this.uow.withTransaction(async (trx) => {
                const { oldVendorCredit, vendorCreditModel } = await this.validate(vendorCreditId, vendorCreditDTO, trx);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onEditing, {
                    oldVendorCredit,
                    vendorCreditDTO,
                    trx,
                });
                const vendorCredit = await this.vendorCreditModel()
                    .query(trx)
                    .upsertGraphAndFetch({
                    id: vendorCreditId,
                    ...vendorCreditModel,
                });
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onEdited, {
                    oldVendorCredit,
                    vendorCredit,
                    vendorCreditDTO,
                    trx,
                });
                return vendorCredit;
            }, trx);
        };
        this.validate = async (vendorCreditId, vendorCreditDTO, trx) => {
            const oldVendorCredit = await this.vendorCreditModel()
                .query(trx)
                .findById(vendorCreditId)
                .forUpdate()
                .throwIfNotFound();
            const vendor = await this.contactModel()
                .query(trx)
                .modify('vendor')
                .findById(vendorCreditDTO.vendorId)
                .throwIfNotFound();
            await this.itemsEntriesService.validateItemsIdsExistance(vendorCreditDTO.entries);
            await this.itemsEntriesService.validateNonPurchasableEntriesItems(vendorCreditDTO.entries);
            await this.itemsEntriesService.validateEntriesIdsExistance(vendorCreditId, 'VendorCredit', vendorCreditDTO.entries);
            const vendorCreditModel = await this.vendorCreditDTOTransform.transformCreateEditDTOToModel(vendorCreditDTO, vendor.currencyCode, oldVendorCredit);
            this.vendorCreditDTOTransform.validateCreditAmountNotBelowUsed(oldVendorCredit, vendorCreditModel.amount);
            return { oldVendorCredit, vendorCreditModel };
        };
    }
};
exports.EditVendorCreditService = EditVendorCreditService;
exports.EditVendorCreditService = EditVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __param(5, (0, common_1.Inject)(Contact_1.Contact.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        ItemsEntries_service_1.ItemsEntriesService,
        VendorCreditDTOTransform_service_1.VendorCreditDTOTransformService, Function, Function])
], EditVendorCreditService);
//# sourceMappingURL=EditVendorCredit.service.js.map