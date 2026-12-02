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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegonizeTransactionsPrcessor = void 0;
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const RecognizeTranasctions_service_1 = require("../commands/RecognizeTranasctions.service");
const RevertRecognizedTransactions_service_1 = require("../commands/RevertRecognizedTransactions.service");
const _types_1 = require("../_types");
let RegonizeTransactionsPrcessor = class RegonizeTransactionsPrcessor extends bullmq_2.WorkerHost {
    constructor(recognizeTranasctionsService, revertRecognizedTransactionsService, clsService) {
        super();
        this.recognizeTranasctionsService = recognizeTranasctionsService;
        this.revertRecognizedTransactionsService = revertRecognizedTransactionsService;
        this.clsService = clsService;
    }
    async process(job) {
        const { ruleId, transactionsCriteria, shouldRevert } = job.data;
        this.clsService.set('organizationId', job.data.organizationId);
        this.clsService.set('userId', job.data.userId);
        try {
            if (shouldRevert) {
                await this.revertRecognizedTransactionsService.revertRecognizedTransactions(ruleId, transactionsCriteria);
            }
            await this.recognizeTranasctionsService.recognizeTransactions(ruleId, transactionsCriteria);
        }
        catch (error) {
            console.log(error);
        }
    }
};
exports.RegonizeTransactionsPrcessor = RegonizeTransactionsPrcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_1.Job]),
    __metadata("design:returntype", Promise)
], RegonizeTransactionsPrcessor.prototype, "process", null);
exports.RegonizeTransactionsPrcessor = RegonizeTransactionsPrcessor = __decorate([
    (0, bullmq_2.Processor)({
        name: _types_1.RecognizeUncategorizedTransactionsQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [RecognizeTranasctions_service_1.RecognizeTranasctionsService,
        RevertRecognizedTransactions_service_1.RevertRecognizedTransactionsService,
        nestjs_cls_1.ClsService])
], RegonizeTransactionsPrcessor);
//# sourceMappingURL=RecognizeTransactionsJob.js.map