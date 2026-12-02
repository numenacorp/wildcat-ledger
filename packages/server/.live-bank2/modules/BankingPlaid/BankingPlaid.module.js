"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingPlaidModule = void 0;
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const Socket_module_1 = require("../Socket/Socket.module");
const PlaidUpdateTransactionsOnItemCreatedSubscriber_1 = require("./subscribers/PlaidUpdateTransactionsOnItemCreatedSubscriber");
const PlaidUpdateTransactions_1 = require("./command/PlaidUpdateTransactions");
const PlaidSyncDB_1 = require("./command/PlaidSyncDB");
const PlaidWebhooks_1 = require("./command/PlaidWebhooks");
const GetPlaidLinkToken_service_1 = require("./queries/GetPlaidLinkToken.service");
const PlaidApplication_1 = require("./PlaidApplication");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const PlaidItem_1 = require("./models/PlaidItem");
const Plaid_module_1 = require("../Plaid/Plaid.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const BankingCategorize_module_1 = require("../BankingCategorize/BankingCategorize.module");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const PlaidItem_2 = require("./command/PlaidItem");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const SystemPlaidItem_1 = require("./models/SystemPlaidItem");
const BankingPlaid_controller_1 = require("./BankingPlaid.controller");
const BankingPlaidWebhooks_controller_1 = require("./BankingPlaidWebhooks.controller");
const SetupPlaidItemTenant_service_1 = require("./command/SetupPlaidItemTenant.service");
const BankingPlaid_types_1 = require("./types/BankingPlaid.types");
const PlaidFetchTransactionsJob_1 = require("./jobs/PlaidFetchTransactionsJob");
const PlaidWebhookVerification_service_1 = require("./PlaidWebhookVerification.service");
const BankingTransactionsRegonize_module_1 = require("../BankingTranasctionsRegonize/BankingTransactionsRegonize.module");
const RecognizeSyncedBankTransactions_subscriber_1 = require("./subscribers/RecognizeSyncedBankTransactions.subscriber");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(PlaidItem_1.PlaidItem)];
let BankingPlaidModule = class BankingPlaidModule {
};
exports.BankingPlaidModule = BankingPlaidModule;
exports.BankingPlaidModule = BankingPlaidModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_2.TenancyModule,
            Socket_module_1.SocketModule,
            Plaid_module_1.PlaidModule,
            Accounts_module_1.AccountsModule,
            BankingCategorize_module_1.BankingCategorizeModule,
            BankingTransactions_module_1.BankingTransactionsModule,
            BankingTransactionsRegonize_module_1.BankingTransactionsRegonizeModule,
            bullmq_1.BullModule.registerQueue({
                name: BankingPlaid_types_1.UpdateBankingPlaidTransitionsQueueJob,
                defaultJobOptions: {
                    removeOnComplete: true,
                    removeOnFail: true,
                },
            }),
            nestjs_1.BullBoardModule.forFeature({
                name: BankingPlaid_types_1.UpdateBankingPlaidTransitionsQueueJob,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            ...models,
        ],
        providers: [
            (0, SystemModels_module_1.InjectSystemModel)(SystemPlaidItem_1.SystemPlaidItem),
            PlaidItem_2.PlaidItemService,
            PlaidUpdateTransactions_1.PlaidUpdateTransactions,
            PlaidSyncDB_1.PlaidSyncDb,
            PlaidWebhooks_1.PlaidWebooks,
            GetPlaidLinkToken_service_1.PlaidLinkTokenService,
            PlaidApplication_1.PlaidApplication,
            SetupPlaidItemTenant_service_1.SetupPlaidItemTenantService,
            PlaidWebhookVerification_service_1.PlaidWebhookVerificationService,
            PlaidFetchTransactionsJob_1.PlaidFetchTransactionsProcessor,
            PlaidUpdateTransactionsOnItemCreatedSubscriber_1.PlaidUpdateTransactionsOnItemCreatedSubscriber,
            RecognizeSyncedBankTransactions_subscriber_1.RecognizeSyncedBankTranasctionsSubscriber,
        ],
        exports: [...models],
        controllers: [BankingPlaid_controller_1.BankingPlaidController, BankingPlaidWebhooks_controller_1.BankingPlaidWebhooksController],
    })
], BankingPlaidModule);
//# sourceMappingURL=BankingPlaid.module.js.map