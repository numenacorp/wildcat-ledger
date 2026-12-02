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
exports.ActivateTaxRateService = void 0;
const common_1 = require("@nestjs/common");
const CommandTaxRatesValidator_service_1 = require("./CommandTaxRatesValidator.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const TaxRate_model_1 = require("../models/TaxRate.model");
const events_1 = require("../../../common/events/events");
let ActivateTaxRateService = class ActivateTaxRateService {
    constructor(eventEmitter, uow, validators, taxRateModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validators = validators;
        this.taxRateModel = taxRateModel;
    }
    async activateTaxRate(taxRateId) {
        const oldTaxRate = await this.taxRateModel().query().findById(taxRateId);
        this.validators.validateTaxRateExistance(oldTaxRate);
        this.validators.validateTaxRateNotActive(oldTaxRate);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onActivating, {
                taxRateId,
                trx,
            });
            const taxRate = await this.taxRateModel()
                .query(trx)
                .findById(taxRateId)
                .patch({ active: true });
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onActivated, {
                taxRateId,
                trx,
            });
            return taxRate;
        });
    }
};
exports.ActivateTaxRateService = ActivateTaxRateService;
exports.ActivateTaxRateService = ActivateTaxRateService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandTaxRatesValidator_service_1.CommandTaxRatesValidators, Function])
], ActivateTaxRateService);
//# sourceMappingURL=ActivateTaxRate.service.js.map