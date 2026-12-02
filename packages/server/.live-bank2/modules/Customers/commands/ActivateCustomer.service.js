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
exports.ActivateCustomer = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const CustomerValidators_service_1 = require("./CustomerValidators.service");
const Customer_1 = require("../models/Customer");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let ActivateCustomer = class ActivateCustomer {
    constructor(uow, eventPublisher, validators, customerModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validators = validators;
        this.customerModel = customerModel;
    }
    async activateCustomer(customerId) {
        const oldCustomer = await this.customerModel()
            .query()
            .findById(customerId)
            .throwIfNotFound();
        this.validators.validateNotAlreadyPublished(oldCustomer);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.customers.onActivating, {
                trx,
                oldCustomer,
            });
            const customer = await this.customerModel()
                .query(trx)
                .findById(customerId)
                .updateAndFetchById(customerId, { active: true });
            await this.eventPublisher.emitAsync(events_1.events.customers.onActivated, {
                trx,
                oldCustomer,
                customer,
            });
        });
    }
};
exports.ActivateCustomer = ActivateCustomer;
exports.ActivateCustomer = ActivateCustomer = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CustomerValidators_service_1.CustomerValidators, Function])
], ActivateCustomer);
//# sourceMappingURL=ActivateCustomer.service.js.map