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
exports.EditOpeningBalanceVendorService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Vendor_1 = require("../models/Vendor");
const events_1 = require("../../../common/events/events");
let EditOpeningBalanceVendorService = class EditOpeningBalanceVendorService {
    constructor(eventPublisher, uow, vendorModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.vendorModel = vendorModel;
    }
    async editOpeningBalance(vendorId, openingBalanceEditDTO) {
        const oldVendor = await this.vendorModel()
            .query()
            .findById(vendorId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.vendors.onOpeningBalanceChanging, {
                oldVendor,
                openingBalanceEditDTO,
                trx,
            });
            const vendor = await this.vendorModel()
                .query()
                .patchAndFetchById(vendorId, {
                ...openingBalanceEditDTO,
            });
            await this.eventPublisher.emitAsync(events_1.events.vendors.onOpeningBalanceChanged, {
                vendor,
                oldVendor,
                openingBalanceEditDTO,
                trx,
            });
            return vendor;
        });
    }
};
exports.EditOpeningBalanceVendorService = EditOpeningBalanceVendorService;
exports.EditOpeningBalanceVendorService = EditOpeningBalanceVendorService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], EditOpeningBalanceVendorService);
//# sourceMappingURL=EditOpeningBalanceVendor.service.js.map