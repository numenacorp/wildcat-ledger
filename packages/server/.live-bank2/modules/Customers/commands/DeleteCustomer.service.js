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
exports.DeleteCustomer = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Customer_1 = require("../models/Customer");
const events_1 = require("../../../common/events/events");
const constants_1 = require("../constants");
let DeleteCustomer = class DeleteCustomer {
    constructor(uow, eventPublisher, customerModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.customerModel = customerModel;
    }
    async deleteCustomer(customerId, trx) {
        const query = this.customerModel().query(trx);
        const oldCustomer = await query.findById(customerId).throwIfNotFound();
        await this.eventPublisher.emitAsync(events_1.events.customers.onDeleting, {
            customerId,
            oldCustomer,
        });
        return this.uow.withTransaction(async (transaction) => {
            await this.customerModel()
                .query(transaction)
                .findById(customerId)
                .deleteIfNoRelations({
                type: constants_1.ERRORS.CUSTOMER_HAS_TRANSACTIONS,
                message: 'Customer has associated transactions',
            });
            await this.eventPublisher.emitAsync(events_1.events.customers.onDeleted, {
                customerId,
                oldCustomer,
                trx: transaction,
            });
        }, trx);
    }
};
exports.DeleteCustomer = DeleteCustomer;
exports.DeleteCustomer = DeleteCustomer = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], DeleteCustomer);
//# sourceMappingURL=DeleteCustomer.service.js.map