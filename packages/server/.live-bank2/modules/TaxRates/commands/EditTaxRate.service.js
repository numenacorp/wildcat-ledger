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
exports.EditTaxRateService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const CommandTaxRatesValidator_service_1 = require("./CommandTaxRatesValidator.service");
const TaxRate_model_1 = require("../models/TaxRate.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let EditTaxRateService = class EditTaxRateService {
    constructor(eventEmitter, uow, validators, taxRateModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validators = validators;
        this.taxRateModel = taxRateModel;
        this.isTaxRateDTOChanged = (taxRate, editTaxRateDTO) => {
            return (taxRate.rate !== editTaxRateDTO.rate ||
                taxRate.name !== editTaxRateDTO.name ||
                taxRate.code !== editTaxRateDTO.code);
        };
    }
    async editTaxRateOrCreate(oldTaxRate, editTaxRateDTO, trx) {
        const isTaxDTOChanged = this.isTaxRateDTOChanged(oldTaxRate, editTaxRateDTO);
        if (isTaxDTOChanged) {
            await this.taxRateModel().query(trx).findById(oldTaxRate.id).delete();
            return this.taxRateModel()
                .query(trx)
                .insertAndFetch({
                ...(0, lodash_1.omit)(oldTaxRate, ['id']),
                ...editTaxRateDTO,
            });
        }
        else {
            return this.taxRateModel()
                .query(trx)
                .patchAndFetchById(oldTaxRate.id, {
                ...editTaxRateDTO,
            });
        }
    }
    async editTaxRate(taxRateId, editTaxRateDTO) {
        const oldTaxRate = await this.taxRateModel().query().findById(taxRateId);
        this.validators.validateTaxRateExistance(oldTaxRate);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onEditing, {
                editTaxRateDTO,
                trx,
            });
            const taxRate = await this.editTaxRateOrCreate(oldTaxRate, editTaxRateDTO, trx);
            await this.eventEmitter.emitAsync(events_1.events.taxRates.onEdited, {
                editTaxRateDTO,
                oldTaxRate,
                taxRate,
                trx,
            });
            return taxRate;
        });
    }
};
exports.EditTaxRateService = EditTaxRateService;
exports.EditTaxRateService = EditTaxRateService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandTaxRatesValidator_service_1.CommandTaxRatesValidators, Function])
], EditTaxRateService);
//# sourceMappingURL=EditTaxRate.service.js.map