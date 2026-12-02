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
exports.InactivateTaxRateService = void 0;
const common_1 = require("@nestjs/common");
const CommandTaxRatesValidator_service_1 = require("./CommandTaxRatesValidator.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const TaxRate_model_1 = require("../models/TaxRate.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let InactivateTaxRateService = class InactivateTaxRateService {
    constructor(eventEmitter, uow, validators, taxRateModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validators = validators;
        this.taxRateModel = taxRateModel;
    }
    async inactivateTaxRate(taxRateId) {
        const oldTaxRate = await this.taxRateModel().query().findById(taxRateId);
        this.validators.validateTaxRateExistance(oldTaxRate);
        this.validators.validateTaxRateNotInactive(oldTaxRate);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onInactivating, {
                taxRateId,
                trx,
            });
            const taxRate = await this.taxRateModel()
                .query(trx)
                .findById(taxRateId)
                .patch({ active: false });
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onInactivated, {
                taxRateId,
                trx,
            });
            return taxRate;
        });
    }
};
exports.InactivateTaxRateService = InactivateTaxRateService;
exports.InactivateTaxRateService = InactivateTaxRateService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandTaxRatesValidator_service_1.CommandTaxRatesValidators, Function])
], InactivateTaxRateService);
//# sourceMappingURL=InactivateTaxRate.js.map