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
exports.EditBillService = void 0;
const common_1 = require("@nestjs/common");
const BillsValidators_service_1 = require("./BillsValidators.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const BillDTOTransformer_service_1 = require("./BillDTOTransformer.service");
const Bill_1 = require("../models/Bill");
const events_1 = require("../../../common/events/events");
const Vendor_1 = require("../../Vendors/models/Vendor");
const BillLandedCostsBridge_1 = require("../integrations/BillLandedCostsBridge");
let EditBillService = class EditBillService {
    constructor(validators, itemsEntriesService, uow, eventPublisher, landedCostsBridge, transformerDTO, billModel, vendorModel) {
        this.validators = validators;
        this.itemsEntriesService = itemsEntriesService;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.landedCostsBridge = landedCostsBridge;
        this.transformerDTO = transformerDTO;
        this.billModel = billModel;
        this.vendorModel = vendorModel;
    }
    async editBill(billId, billDTO) {
        return this.uow.withTransaction(async (trx) => {
            const { oldBill, billObj } = await this.validate(billId, billDTO, trx);
            await this.eventPublisher.emitAsync(events_1.events.bill.onEditing, {
                oldBill,
                billDTO,
                trx,
            });
            const bill = await this.billModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: billId,
                ...billObj,
            });
            await this.eventPublisher.emitAsync(events_1.events.bill.onEdited, {
                oldBill,
                bill,
                billDTO,
                trx,
            });
            return bill;
        });
    }
    async validate(billId, billDTO, trx) {
        const oldBill = await this.billModel()
            .query(trx)
            .findById(billId)
            .forUpdate()
            .withGraphFetched('entries')
            .throwIfNotFound();
        const vendor = await this.vendorModel()
            .query(trx)
            .findById(billDTO.vendorId)
            .throwIfNotFound();
        if (billDTO.billNumber) {
            await this.validators.validateBillNumberExists(billDTO.billNumber, billId);
        }
        await this.itemsEntriesService.validateEntriesIdsExistance(billId, 'Bill', billDTO.entries);
        await this.itemsEntriesService.validateItemsIdsExistance(billDTO.entries);
        await this.itemsEntriesService.validateNonPurchasableEntriesItems(billDTO.entries);
        const billObj = await this.transformerDTO.billDTOToModel(billDTO, vendor, oldBill);
        this.landedCostsBridge.validateBillEditEntries(oldBill.entries, billObj.entries);
        this.validators.validateBillAmountBiggerPaidAmount(billObj.amount, oldBill.paymentAmount);
        return { oldBill, billObj };
    }
};
exports.EditBillService = EditBillService;
exports.EditBillService = EditBillService = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(7, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [BillsValidators_service_1.BillsValidators,
        ItemsEntries_service_1.ItemsEntriesService,
        UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BillLandedCostsBridge_1.BillLandedCostsBridge,
        BillDTOTransformer_service_1.BillDTOTransformer, Function, Function])
], EditBillService);
//# sourceMappingURL=EditBill.service.js.map