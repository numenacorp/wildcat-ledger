"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingTransactionsRegonizeModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const RecognizedBankTransaction_1 = require("./models/RecognizedBankTransaction");
const RevertRecognizedTransactions_service_1 = require("./commands/RevertRecognizedTransactions.service");
const RecognizeTranasctions_service_1 = require("./commands/RecognizeTranasctions.service");
const TriggerRecognizedTransactions_1 = require("./events/TriggerRecognizedTransactions");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const BankRules_module_1 = require("../BankRules/BankRules.module");
const BankingRecognizedTransactions_controller_1 = require("./BankingRecognizedTransactions.controller");
const RecognizedTransactions_application_1 = require("./RecognizedTransactions.application");
const GetRecongizedTransactions_1 = require("./GetRecongizedTransactions");
const GetRecognizedTransaction_service_1 = require("./queries/GetRecognizedTransaction.service");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const _types_1 = require("./_types");
const RecognizeTransactionsJob_1 = require("./jobs/RecognizeTransactionsJob");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(RecognizedBankTransaction_1.RecognizedBankTransaction)];
let BankingTransactionsRegonizeModule = class BankingTransactionsRegonizeModule {
};
exports.BankingTransactionsRegonizeModule = BankingTransactionsRegonizeModule;
exports.BankingTransactionsRegonizeModule = BankingTransactionsRegonizeModule = __decorate([
    (0, common_1.Module)({
        imports: [
            BankingTransactions_module_1.BankingTransactionsModule,
            Tenancy_module_2.TenancyModule,
            (0, common_1.forwardRef)(() => BankRules_module_1.BankRulesModule),
            bullmq_1.BullModule.registerQueue({
                name: _types_1.RecognizeUncategorizedTransactionsQueue,
            }),
            nestjs_1.BullBoardModule.forFeature({
                name: _types_1.RecognizeUncategorizedTransactionsQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            ...models,
        ],
        providers: [
            RecognizedTransactions_application_1.RecognizedTransactionsApplication,
            GetRecongizedTransactions_1.GetRecognizedTransactionsService,
            RevertRecognizedTransactions_service_1.RevertRecognizedTransactionsService,
            RecognizeTranasctions_service_1.RecognizeTranasctionsService,
            TriggerRecognizedTransactions_1.TriggerRecognizedTransactionsSubscriber,
            GetRecognizedTransaction_service_1.GetRecognizedTransactionService,
            RecognizeTransactionsJob_1.RegonizeTransactionsPrcessor,
        ],
        exports: [
            ...models,
            RevertRecognizedTransactions_service_1.RevertRecognizedTransactionsService,
            RecognizeTranasctions_service_1.RecognizeTranasctionsService,
            bullmq_1.BullModule,
        ],
        controllers: [BankingRecognizedTransactions_controller_1.BankingRecognizedTransactionsController],
    })
], BankingTransactionsRegonizeModule);
//# sourceMappingURL=BankingTransactionsRegonize.module.js.map