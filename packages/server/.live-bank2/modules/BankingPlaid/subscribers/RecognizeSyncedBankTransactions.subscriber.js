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
exports.RecognizeSyncedBankTranasctionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const events_1 = require("../../../common/events/events");
const TransactionsHooks_1 = require("../../Tenancy/TenancyDB/TransactionsHooks");
const _types_1 = require("../../BankingTranasctionsRegonize/_types");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let RecognizeSyncedBankTranasctionsSubscriber = class RecognizeSyncedBankTranasctionsSubscriber {
    constructor(tenancyContext, recognizeTransactionsQueue) {
        this.tenancyContext = tenancyContext;
        this.recognizeTransactionsQueue = recognizeTransactionsQueue;
    }
    async handleRecognizeSyncedBankTransactions({ batch, trx, }) {
        (0, TransactionsHooks_1.runAfterTransaction)(trx, async () => {
            const tenantPayload = await this.tenancyContext.getTenantJobPayload();
            const payload = {
                transactionsCriteria: { batch },
                ...tenantPayload,
            };
            await this.recognizeTransactionsQueue.add(_types_1.RecognizeUncategorizedTransactionsJob, payload);
        });
    }
};
exports.RecognizeSyncedBankTranasctionsSubscriber = RecognizeSyncedBankTranasctionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.plaid.onTransactionsSynced),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RecognizeSyncedBankTranasctionsSubscriber.prototype, "handleRecognizeSyncedBankTransactions", null);
exports.RecognizeSyncedBankTranasctionsSubscriber = RecognizeSyncedBankTranasctionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bullmq_1.InjectQueue)(_types_1.RecognizeUncategorizedTransactionsQueue)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        bullmq_2.Queue])
], RecognizeSyncedBankTranasctionsSubscriber);
//# sourceMappingURL=RecognizeSyncedBankTransactions.subscriber.js.map