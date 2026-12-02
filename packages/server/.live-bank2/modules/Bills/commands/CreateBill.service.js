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
exports.CreateBill = void 0;
const common_1 = require("@nestjs/common");
const BillDTOTransformer_service_1 = require("./BillDTOTransformer.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const BillsValidators_service_1 = require("./BillsValidators.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const Bill_1 = require("../models/Bill");
const Vendor_1 = require("../../Vendors/models/Vendor");
const events_1 = require("../../../common/events/events");
const SubscriptionAccess_service_1 = require("../../Subscription/access/SubscriptionAccess.service");
let CreateBill = class CreateBill {
    constructor(uow, eventPublisher, validators, itemsEntriesService, transformerDTO, subscriptionAccess, billModel, vendorModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validators = validators;
        this.itemsEntriesService = itemsEntriesService;
        this.transformerDTO = transformerDTO;
        this.subscriptionAccess = subscriptionAccess;
        this.billModel = billModel;
        this.vendorModel = vendorModel;
    }
    async createBill(billDTO, trx) {
        await this.subscriptionAccess.assertCanWrite();
        const vendor = await this.vendorModel()
            .query()
            .findById(billDTO.vendorId)
            .throwIfNotFound();
        await this.validators.validateBillNumberExists(billDTO.billNumber);
        await this.itemsEntriesService.validateItemsIdsExistance(billDTO.entries);
        await this.itemsEntriesService.validateNonPurchasableEntriesItems(billDTO.entries);
        await this.validators.validateCostEntriesShouldBeInventoryItems(billDTO.entries);
        const billObj = await this.transformerDTO.billDTOToModel(billDTO, vendor);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bill.onCreating, {
                trx,
                billDTO,
            });
            const bill = await this.billModel()
                .query(trx)
                .upsertGraphAndFetch(billObj);
            await this.eventPublisher.emitAsync(events_1.events.bill.onCreated, {
                bill,
                billDTO,
                trx,
            });
            return bill;
        }, trx);
    }
};
exports.CreateBill = CreateBill;
exports.CreateBill = CreateBill = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(7, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BillsValidators_service_1.BillsValidators,
        ItemsEntries_service_1.ItemsEntriesService,
        BillDTOTransformer_service_1.BillDTOTransformer,
        SubscriptionAccess_service_1.SubscriptionAccessService, Function, Function])
], CreateBill);
//# sourceMappingURL=CreateBill.service.js.map