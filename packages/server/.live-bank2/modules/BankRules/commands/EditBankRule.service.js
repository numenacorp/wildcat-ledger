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
exports.EditBankRuleService = void 0;
const common_1 = require("@nestjs/common");
const BankRule_1 = require("../models/BankRule");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let EditBankRuleService = class EditBankRuleService {
    constructor(uow, eventPublisher, bankRuleModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.bankRuleModel = bankRuleModel;
    }
    transformDTO(editDTO) {
        return {
            ...editDTO,
        };
    }
    async editBankRule(ruleId, editRuleDTO) {
        const oldBankRule = await this.bankRuleModel()
            .query()
            .findById(ruleId)
            .withGraphFetched('conditions')
            .throwIfNotFound();
        const tranformDTO = this.transformDTO(editRuleDTO);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bankRules.onEditing, {
                oldBankRule,
                ruleId,
                editRuleDTO,
                trx,
            });
            const bankRule = await this.bankRuleModel()
                .query(trx)
                .upsertGraphAndFetch({
                ...tranformDTO,
                id: ruleId,
            });
            await this.eventPublisher.emitAsync(events_1.events.bankRules.onEdited, {
                oldBankRule,
                bankRule,
                editRuleDTO,
                trx,
            });
        });
    }
};
exports.EditBankRuleService = EditBankRuleService;
exports.EditBankRuleService = EditBankRuleService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BankRule_1.BankRule.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], EditBankRuleService);
//# sourceMappingURL=EditBankRule.service.js.map