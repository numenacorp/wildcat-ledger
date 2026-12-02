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
exports.OpenBillService = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const Bills_constants_1 = require("../Bills.constants");
const BillsValidators_service_1 = require("./BillsValidators.service");
const Bill_1 = require("../models/Bill");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
let OpenBillService = class OpenBillService {
    constructor(uow, validators, eventPublisher, billModel) {
        this.uow = uow;
        this.validators = validators;
        this.eventPublisher = eventPublisher;
        this.billModel = billModel;
    }
    async openBill(billId) {
        const oldBill = await this.billModel()
            .query()
            .findById(billId)
            .withGraphFetched('entries');
        this.validators.validateBillExistance(oldBill);
        if (oldBill.isOpen) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_ALREADY_OPEN);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bill.onOpening, {
                oldBill,
                trx,
            });
            const bill = await this.billModel()
                .query(trx)
                .patchAndFetchById(billId, {
                openedAt: moment().toMySqlDateTime(),
            })
                .withGraphFetched('entries');
            await this.eventPublisher.emitAsync(events_1.events.bill.onOpened, {
                bill,
                oldBill,
                trx,
            });
        });
    }
};
exports.OpenBillService = OpenBillService;
exports.OpenBillService = OpenBillService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        BillsValidators_service_1.BillsValidators,
        event_emitter_1.EventEmitter2, Function])
], OpenBillService);
//# sourceMappingURL=OpenBill.service.js.map