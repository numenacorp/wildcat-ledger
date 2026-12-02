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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TriggerRecognizedTransactionsSubscriber = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const _types_1 = require("../_types");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let TriggerRecognizedTransactionsSubscriber = class TriggerRecognizedTransactionsSubscriber {
    constructor(tenancyContect, recognizeTransactionsQueue) {
        this.tenancyContect = tenancyContect;
        this.recognizeTransactionsQueue = recognizeTransactionsQueue;
    }
    async recognizedTransactionsOnRuleCreated({ bankRule, }) {
        const tenantPayload = await this.tenancyContect.getTenantJobPayload();
        const payload = {
            ruleId: bankRule.id,
            ...tenantPayload,
        };
        await this.recognizeTransactionsQueue.add(_types_1.RecognizeUncategorizedTransactionsJob, payload);
    }
    async recognizedTransactionsOnRuleEdited({ editRuleDTO: _editRuleDTO, oldBankRule, bankRule, }) {
        if ((0, lodash_1.isEqual)((0, lodash_1.omit)(bankRule, ['createdAt', 'updatedAt']), (0, lodash_1.omit)(oldBankRule, ['createdAt', 'updatedAt']))) {
            return;
        }
        const tenantPayload = await this.tenancyContect.getTenantJobPayload();
        const payload = {
            ruleId: bankRule.id,
            shouldRevert: true,
            ...tenantPayload,
        };
        await this.recognizeTransactionsQueue.add(_types_1.RecognizeUncategorizedTransactionsJob, payload);
    }
    async recognizedTransactionsOnRuleDeleted({ ruleId, }) {
        const tenantPayload = await this.tenancyContect.getTenantJobPayload();
        const payload = {
            ruleId,
            ...tenantPayload,
        };
        await this.recognizeTransactionsQueue.add(_types_1.RecognizeUncategorizedTransactionsJob, payload);
    }
    async triggerRecognizeTransactionsOnImportCommitted({ importId: _importId, }) {
    }
};
exports.TriggerRecognizedTransactionsSubscriber = TriggerRecognizedTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TriggerRecognizedTransactionsSubscriber.prototype, "recognizedTransactionsOnRuleCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TriggerRecognizedTransactionsSubscriber.prototype, "recognizedTransactionsOnRuleEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TriggerRecognizedTransactionsSubscriber.prototype, "recognizedTransactionsOnRuleDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.import.onImportCommitted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_a = typeof IImportFileCommitedEventPayload !== "undefined" && IImportFileCommitedEventPayload) === "function" ? _a : Object]),
    __metadata("design:returntype", Promise)
], TriggerRecognizedTransactionsSubscriber.prototype, "triggerRecognizeTransactionsOnImportCommitted", null);
exports.TriggerRecognizedTransactionsSubscriber = TriggerRecognizedTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bullmq_2.InjectQueue)(_types_1.RecognizeUncategorizedTransactionsQueue)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        bullmq_1.Queue])
], TriggerRecognizedTransactionsSubscriber);
//# sourceMappingURL=TriggerRecognizedTransactions.js.map