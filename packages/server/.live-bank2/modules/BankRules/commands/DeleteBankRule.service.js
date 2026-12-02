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
exports.DeleteBankRuleService = void 0;
const common_1 = require("@nestjs/common");
const BankRule_1 = require("../models/BankRule");
const BankRuleCondition_1 = require("../models/BankRuleCondition");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let DeleteBankRuleService = class DeleteBankRuleService {
    constructor(bankRuleModel, bankRuleConditionModel, uow, eventPublisher) {
        this.bankRuleModel = bankRuleModel;
        this.bankRuleConditionModel = bankRuleConditionModel;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
    }
    async deleteBankRule(ruleId, trx) {
        const oldBankRule = await this.bankRuleModel()
            .query()
            .findById(ruleId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bankRules.onDeleting, {
                oldBankRule,
                ruleId,
                trx,
            });
            await this.bankRuleConditionModel()
                .query(trx)
                .where('ruleId', ruleId)
                .delete();
            await this.bankRuleModel().query(trx).findById(ruleId).delete();
            await this.eventPublisher.emitAsync(events_1.events.bankRules.onDeleted, {
                ruleId,
                trx,
            });
        }, trx);
    }
};
exports.DeleteBankRuleService = DeleteBankRuleService;
exports.DeleteBankRuleService = DeleteBankRuleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(BankRule_1.BankRule.name)),
    __param(1, (0, common_1.Inject)(BankRuleCondition_1.BankRuleCondition.name)),
    __metadata("design:paramtypes", [Function, Function, UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2])
], DeleteBankRuleService);
//# sourceMappingURL=DeleteBankRule.service.js.map