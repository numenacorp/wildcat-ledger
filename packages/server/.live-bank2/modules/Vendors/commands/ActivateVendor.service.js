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
exports.ActivateVendorService = void 0;
const common_1 = require("@nestjs/common");
const VendorValidators_1 = require("./VendorValidators");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const Vendor_1 = require("../models/Vendor");
const events_1 = require("../../../common/events/events");
let ActivateVendorService = class ActivateVendorService {
    constructor(uow, eventPublisher, validators, vendorModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validators = validators;
        this.vendorModel = vendorModel;
    }
    async activateVendor(vendorId) {
        const oldVendor = await this.vendorModel()
            .query()
            .findById(vendorId)
            .throwIfNotFound();
        this.validators.validateNotAlreadyPublished(oldVendor);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.vendors.onActivating, {
                trx,
                oldVendor,
            });
            const vendor = await this.vendorModel()
                .query(trx)
                .updateAndFetchById(vendorId, {
                active: true,
            });
            await this.eventPublisher.emitAsync(events_1.events.vendors.onActivated, {
                trx,
                oldVendor,
                vendor,
            });
        });
    }
};
exports.ActivateVendorService = ActivateVendorService;
exports.ActivateVendorService = ActivateVendorService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Vendor_1.Vendor.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        VendorValidators_1.VendorValidators, Function])
], ActivateVendorService);
//# sourceMappingURL=ActivateVendor.service.js.map