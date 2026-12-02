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
exports.PauseRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoiceValidators_service_1 = require("./RecurringInvoiceValidators.service");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
let PauseRecurringInvoice = class PauseRecurringInvoice {
    constructor(validators, uow, recurringInvoiceModel) {
        this.validators = validators;
        this.uow = uow;
        this.recurringInvoiceModel = recurringInvoiceModel;
    }
    async pauseRecurringInvoice(recurringInvoiceId) {
        const recurringInvoice = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId)
            .throwIfNotFound();
        this.validators.validateCanPause(recurringInvoice);
        return this.uow.withTransaction(async (trx) => {
            return this.recurringInvoiceModel()
                .query(trx)
                .patchAndFetchById(recurringInvoiceId, {
                status: RecurringInvoice_types_1.RecurringInvoiceStatus.Paused,
            });
        });
    }
};
exports.PauseRecurringInvoice = PauseRecurringInvoice;
exports.PauseRecurringInvoice = PauseRecurringInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __metadata("design:paramtypes", [RecurringInvoiceValidators_service_1.RecurringInvoiceValidators,
        UnitOfWork_service_1.UnitOfWork, Function])
], PauseRecurringInvoice);
//# sourceMappingURL=PauseRecurringInvoice.service.js.map