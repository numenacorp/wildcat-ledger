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
exports.OpenVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const VendorCredit_1 = require("../models/VendorCredit");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
let OpenVendorCreditService = class OpenVendorCreditService {
    constructor(eventPublisher, uow, vendorCreditModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.vendorCreditModel = vendorCreditModel;
        this.openVendorCredit = async (vendorCreditId, trx) => {
            return this.uow.withTransaction(async (trx) => {
                const oldVendorCredit = await this.validate(vendorCreditId, trx);
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onOpen, {
                    vendorCreditId,
                    oldVendorCredit,
                });
                const eventPayload = {
                    vendorCreditId,
                    oldVendorCredit,
                    trx,
                };
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onOpening, eventPayload);
                const vendorCredit = await this.vendorCreditModel()
                    .query(trx)
                    .findById(vendorCreditId)
                    .updateAndFetchById(vendorCreditId, {
                    openedAt: new Date(),
                })
                    .withGraphFetched('entries');
                await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onOpened, {
                    ...eventPayload,
                    vendorCredit,
                });
                return vendorCredit;
            }, trx);
        };
        this.validate = async (vendorCreditId, trx) => {
            const oldVendorCredit = await this.vendorCreditModel()
                .query(trx)
                .findById(vendorCreditId)
                .forUpdate()
                .throwIfNotFound();
            this.throwErrorIfAlreadyOpen(oldVendorCredit);
            return oldVendorCredit;
        };
        this.throwErrorIfAlreadyOpen = (vendorCredit) => {
            if (vendorCredit.openedAt) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_ALREADY_OPENED);
            }
        };
    }
};
exports.OpenVendorCreditService = OpenVendorCreditService;
exports.OpenVendorCreditService = OpenVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], OpenVendorCreditService);
//# sourceMappingURL=OpenVendorCredit.service.js.map