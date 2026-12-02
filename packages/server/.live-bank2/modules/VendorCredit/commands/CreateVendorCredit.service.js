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
exports.CreateVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const VendorCredit_1 = require("../models/VendorCredit");
const Vendor_1 = require("../../Vendors/models/Vendor");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const VendorCreditDTOTransform_service_1 = require("./VendorCreditDTOTransform.service");
let CreateVendorCreditService = class CreateVendorCreditService {
    constructor(uow, itemsEntriesService, eventPublisher, vendorCreditDTOTransformService, vendorCreditModel, vendorModel) {
        this.uow = uow;
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.vendorCreditDTOTransformService = vendorCreditDTOTransformService;
        this.vendorCreditModel = vendorCreditModel;
        this.vendorModel = vendorModel;
        this.newVendorCredit = async (vendorCreditCreateDTO, trx) => {
            await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onCreate, {
                vendorCreditCreateDTO,
            });
            const vendor = await this.vendorModel()
                .query()
                .findById(vendorCreditCreateDTO.vendorId)
                .throwIfNotFound();
            await this.itemsEntriesService.validateNonPurchasableEntriesItems(vendorCreditCreateDTO.entries);
            const vendorCreditModel = await this.vendorCreditDTOTransformService.transformCreateEditDTOToModel(vendorCreditCreateDTO, vendor.currencyCode);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onCreating, {
                    vendorCreditCreateDTO,
                    trx,
                });
                const vendorCredit = await this.vendorCreditModel()
                    .query(trx)
                    .upsertGraphAndFetch({
                    ...vendorCreditModel,
                });
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onCreated, {
                    vendorCredit,
                    vendorCreditCreateDTO,
                    trx,
                });
                return vendorCredit;
            }, trx);
        };
    }
};
exports.CreateVendorCreditService = CreateVendorCreditService;
exports.CreateVendorCreditService = CreateVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __param(5, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        VendorCreditDTOTransform_service_1.VendorCreditDTOTransformService, Function, Function])
], CreateVendorCreditService);
//# sourceMappingURL=CreateVendorCredit.service.js.map