"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const core_1 = require("@nestjs/core");
const path_1 = require("path");
const serve_static_1 = require("@nestjs/serve-static");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const nestjs_i18n_1 = require("nestjs-i18n");
const nestjs_1 = require("@bull-board/nestjs");
const express_1 = require("@bull-board/express");
const bull_board_auth_middleware_1 = require("../../middleware/bull-board-auth.middleware");
const bullmq_1 = require("@nestjs/bullmq");
const schedule_1 = require("@nestjs/schedule");
const passport_1 = require("@nestjs/passport");
const nestjs_cls_1 = require("nestjs-cls");
const App_controller_1 = require("./App.controller");
const App_service_1 = require("./App.service");
const Items_module_1 = require("../Items/Items.module");
const ItemReorderPoints_module_1 = require("../ItemReorderPoints/ItemReorderPoints.module");
const config_2 = require("../../common/config");
const env_1 = require("../../common/config/env");
const SystemDB_module_1 = require("../System/SystemDB/SystemDB.module");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const logger_middleware_1 = require("../../middleware/logger.middleware");
const ExcludeNull_interceptor_1 = require("../../interceptors/ExcludeNull.interceptor");
const user_ip_interceptor_1 = require("../../interceptors/user-ip.interceptor");
const Transformer_module_1 = require("../Transformer/Transformer.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const Expenses_module_1 = require("../Expenses/Expenses.module");
const ItemCategory_module_1 = require("../ItemCategories/ItemCategory.module");
const TaxRate_module_1 = require("../TaxRates/TaxRate.module");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const Branches_module_1 = require("../Branches/Branches.module");
const TrackingCategories_module_1 = require("../TrackingCategories/TrackingCategories.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const serialize_interceptor_1 = require("../../common/interceptors/serialize.interceptor");
const to_json_interceptor_1 = require("../../common/interceptors/to-json.interceptor");
const ClassValidation_pipe_1 = require("../../common/pipes/ClassValidation.pipe");
const service_error_filter_1 = require("../../common/filters/service-error.filter");
const model_has_relations_filter_1 = require("../../common/filters/model-has-relations.filter");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const Customers_module_1 = require("../Customers/Customers.module");
const Vendors_module_1 = require("../Vendors/Vendors.module");
const SaleEstimates_module_1 = require("../SaleEstimates/SaleEstimates.module");
const Bills_module_1 = require("../Bills/Bills.module");
const SaleInvoices_module_1 = require("../SaleInvoices/SaleInvoices.module");
const RecurringInvoices_module_1 = require("../RecurringInvoices/RecurringInvoices.module");
const SaleReceipts_module_1 = require("../SaleReceipts/SaleReceipts.module");
const ManualJournals_module_1 = require("../ManualJournals/ManualJournals.module");
const CreditNotes_module_1 = require("../CreditNotes/CreditNotes.module");
const VendorCredits_module_1 = require("../VendorCredit/VendorCredits.module");
const VendorCreditApplyBills_module_1 = require("../VendorCreditsApplyBills/VendorCreditApplyBills.module");
const VendorCreditsRefund_module_1 = require("../VendorCreditsRefund/VendorCreditsRefund.module");
const CreditNoteRefunds_module_1 = require("../CreditNoteRefunds/CreditNoteRefunds.module");
const BillPayments_module_1 = require("../BillPayments/BillPayments.module");
const PaymentsReceived_module_1 = require("../PaymentReceived/PaymentsReceived.module");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const BankRules_module_1 = require("../BankRules/BankRules.module");
const BankAccounts_module_1 = require("../BankingAccounts/BankAccounts.module");
const BankingTransactionsExclude_module_1 = require("../BankingTransactionsExclude/BankingTransactionsExclude.module");
const BankingTransactionsRegonize_module_1 = require("../BankingTranasctionsRegonize/BankingTransactionsRegonize.module");
const BankingMatching_module_1 = require("../BankingMatching/BankingMatching.module");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const TransactionsLocking_module_1 = require("../TransactionsLocking/TransactionsLocking.module");
const Settings_module_1 = require("../Settings/Settings.module");
const InventoryAdjustments_module_1 = require("../InventoryAdjutments/InventoryAdjustments.module");
const postHog_module_1 = require("../EventsTracker/postHog.module");
const EventTracker_module_1 = require("../EventsTracker/EventTracker.module");
const Mail_module_1 = require("../Mail/Mail.module");
const FinancialStatements_module_1 = require("../FinancialStatements/FinancialStatements.module");
const StripePayment_module_1 = require("../StripePayment/StripePayment.module");
const Features_module_1 = require("../Features/Features.module");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const WarehouseTransfers_module_1 = require("../WarehousesTransfers/WarehouseTransfers.module");
const Dashboard_module_1 = require("../Dashboard/Dashboard.module");
const PaymentLinks_module_1 = require("../PaymentLinks/PaymentLinks.module");
const Roles_module_1 = require("../Roles/Roles.module");
const Subscription_module_1 = require("../Subscription/Subscription.module");
const Organization_module_1 = require("../Organization/Organization.module");
const Workspaces_module_1 = require("../ee/Workspaces/Workspaces.module");
const TenantDBManager_module_1 = require("../TenantDBManager/TenantDBManager.module");
const PaymentServices_module_1 = require("../PaymentServices/PaymentServices.module");
const Auth_module_1 = require("../Auth/Auth.module");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const Loops_module_1 = require("../Loops/Loops.module");
const Attachment_module_1 = require("../Attachments/Attachment.module");
const S3_module_1 = require("../S3/S3.module");
const Export_module_1 = require("../Export/Export.module");
const Import_module_1 = require("../Import/Import.module");
const CreditNotesApplyInvoice_module_1 = require("../CreditNotesApplyInvoice/CreditNotesApplyInvoice.module");
const Resource_module_1 = require("../Resource/Resource.module");
const Views_module_1 = require("../Views/Views.module");
const Currencies_module_1 = require("../Currencies/Currencies.module");
const Miscellaneous_module_1 = require("../Miscellaneous/Miscellaneous.module");
const Users_module_1 = require("../UsersModule/Users.module");
const Contacts_module_1 = require("../Contacts/Contacts.module");
const BankingPlaid_module_1 = require("../BankingPlaid/BankingPlaid.module");
const BankingCategorize_module_1 = require("../BankingCategorize/BankingCategorize.module");
const ExchangeRates_module_1 = require("../ExchangeRates/ExchangeRates.module");
const Webhooks_module_1 = require("../Webhooks/Webhooks.module");
const TenantModelsInitialize_module_1 = require("../Tenancy/TenantModelsInitialize.module");
const Socket_module_1 = require("../Socket/Socket.module");
const Notifications_module_1 = require("../Notifications/Notifications.module");
const EE_module_1 = require("../EE/EE.module");
const Analytics_module_1 = require("../Analytics/Analytics.module");
const throttler_1 = require("@nestjs/throttler");
const LedgerExt_module_1 = require("../LedgerExt/LedgerExt.module");
const AppThrottle_module_1 = require("./AppThrottle.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer
            .apply(logger_middleware_1.LoggerMiddleware)
            .forRoutes({ path: '*', method: common_1.RequestMethod.ALL });
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '../../..', 'public'),
                serveRoot: '/public',
            }),
            config_1.ConfigModule.forRoot({
                envFilePath: env_1.ENV_FILE_PATHS,
                load: config_2.config,
                isGlobal: true,
            }),
            SystemDB_module_1.SystemDatabaseModule,
            SystemModels_module_1.SystemModelsModule,
            event_emitter_1.EventEmitterModule.forRoot(),
            nestjs_i18n_1.I18nModule.forRootAsync({
                useFactory: () => ({
                    fallbackLanguage: 'en',
                    loaderOptions: {
                        path: (0, path_1.join)(__dirname, '../../i18n/'),
                        watch: true,
                    },
                }),
                resolvers: [
                    new nestjs_i18n_1.QueryResolver(),
                    new nestjs_i18n_1.HeaderResolver(),
                    new nestjs_i18n_1.CookieResolver(),
                    nestjs_i18n_1.AcceptLanguageResolver,
                ],
            }),
            passport_1.PassportModule,
            AppThrottle_module_1.AppThrottleModule,
            bullmq_1.BullModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    connection: {
                        host: configService.get('queue.host'),
                        port: configService.get('queue.port'),
                    },
                    prefix: configService.get('queue.prefix'),
                }),
                inject: [config_1.ConfigService],
            }),
            nestjs_1.BullBoardModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => {
                    const enabled = configService.get('bullBoard.enabled');
                    const username = configService.get('bullBoard.username');
                    const password = configService.get('bullBoard.password');
                    return {
                        route: '/queues',
                        adapter: express_1.ExpressAdapter,
                        middleware: (0, bull_board_auth_middleware_1.createBullBoardAuthMiddleware)(enabled, username, password),
                    };
                },
                inject: [config_1.ConfigService],
            }),
            nestjs_cls_1.ClsModule.forRoot({
                global: true,
                middleware: {
                    setup: (cls, req, _res) => {
                        cls.set('organizationId', req.headers['organization-id']);
                    },
                    mount: true,
                    generateId: true,
                    saveReq: true,
                },
            }),
            nestjs_redis_1.RedisModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    config: {
                        host: configService.get('redis.host'),
                        port: configService.get('redis.port'),
                    },
                }),
                inject: [config_1.ConfigService],
            }),
            schedule_1.ScheduleModule.forRoot(),
            TenancyDB_module_1.TenancyDatabaseModule,
            Tenancy_module_1.TenancyModelsModule,
            TenantModelsInitialize_module_1.TenantModelsInitializeModule,
            Auth_module_1.AuthModule,
            Tenancy_module_2.TenancyModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            Transformer_module_1.TransformerModule,
            Mail_module_1.MailModule,
            Items_module_1.ItemsModule,
            ItemReorderPoints_module_1.ItemReorderPointsModule,
            ItemCategory_module_1.ItemCategoryModule,
            Accounts_module_1.AccountsModule,
            Expenses_module_1.ExpensesModule,
            TaxRate_module_1.TaxRatesModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            Branches_module_1.BranchesModule,
            TrackingCategories_module_1.TrackingCategoriesModule,
            Warehouses_module_1.WarehousesModule,
            WarehouseTransfers_module_1.WarehousesTransfersModule,
            Customers_module_1.CustomersModule,
            Vendors_module_1.VendorsModule,
            SaleInvoices_module_1.SaleInvoicesModule,
            RecurringInvoices_module_1.RecurringInvoicesModule,
            SaleEstimates_module_1.SaleEstimatesModule,
            SaleReceipts_module_1.SaleReceiptsModule,
            Bills_module_1.BillsModule,
            ManualJournals_module_1.ManualJournalsModule,
            CreditNotes_module_1.CreditNotesModule,
            VendorCredits_module_1.VendorCreditsModule,
            VendorCreditApplyBills_module_1.VendorCreditApplyBillsModule,
            VendorCreditsRefund_module_1.VendorCreditsRefundModule,
            CreditNoteRefunds_module_1.CreditNoteRefundsModule,
            CreditNotesApplyInvoice_module_1.CreditNotesApplyInvoiceModule,
            BillPayments_module_1.BillPaymentsModule,
            PaymentsReceived_module_1.PaymentsReceivedModule,
            Ledger_module_1.LedgerModule,
            BankAccounts_module_1.BankAccountsModule,
            BankRules_module_1.BankRulesModule,
            BankingTransactionsExclude_module_1.BankingTransactionsExcludeModule,
            BankingTransactionsRegonize_module_1.BankingTransactionsRegonizeModule,
            BankingTransactions_module_1.BankingTransactionsModule,
            BankingMatching_module_1.BankingMatchingModule,
            BankingPlaid_module_1.BankingPlaidModule,
            BankingCategorize_module_1.BankingCategorizeModule,
            TransactionsLocking_module_1.TransactionsLockingModule,
            Settings_module_1.SettingsModule,
            Features_module_1.FeaturesModule,
            InventoryAdjustments_module_1.InventoryAdjustmentsModule,
            InventoryCost_module_1.InventoryCostModule,
            postHog_module_1.PostHogModule,
            EventTracker_module_1.EventTrackerModule,
            FinancialStatements_module_1.FinancialStatementsModule,
            StripePayment_module_1.StripePaymentModule,
            Dashboard_module_1.DashboardModule,
            PaymentLinks_module_1.PaymentLinksModule,
            Roles_module_1.RolesModule,
            Subscription_module_1.SubscriptionModule,
            Organization_module_1.OrganizationModule,
            Workspaces_module_1.WorkspacesModule,
            TenantDBManager_module_1.TenantDBManagerModule,
            PaymentServices_module_1.PaymentServicesModule,
            Loops_module_1.LoopsModule,
            Attachment_module_1.AttachmentsModule,
            S3_module_1.S3Module,
            Export_module_1.ExportModule,
            Import_module_1.ImportModule,
            Resource_module_1.ResourceModule,
            Views_module_1.ViewsModule,
            Currencies_module_1.CurrenciesModule,
            Miscellaneous_module_1.MiscellaneousModule,
            Users_module_1.UsersModule,
            Contacts_module_1.ContactsModule,
            Socket_module_1.SocketModule,
            Notifications_module_1.NotificationsModule,
            EE_module_1.EEModule,
            Analytics_module_1.AnalyticsModule,
            ExchangeRates_module_1.ExchangeRatesModule,
            Webhooks_module_1.WebhooksModule,
            LedgerExt_module_1.LedgerExtModule,
        ],
        controllers: [App_controller_1.AppController],
        providers: [
            {
                provide: core_1.APP_PIPE,
                useClass: ClassValidation_pipe_1.ValidationPipe,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: serialize_interceptor_1.SerializeInterceptor,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: to_json_interceptor_1.ToJsonInterceptor,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: user_ip_interceptor_1.UserIpInterceptor,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: ExcludeNull_interceptor_1.ExcludeNullInterceptor,
            },
            {
                provide: core_1.APP_FILTER,
                useClass: service_error_filter_1.ServiceErrorFilter,
            },
            {
                provide: core_1.APP_FILTER,
                useClass: model_has_relations_filter_1.ModelHasRelationsFilter,
            },
            App_service_1.AppService,
        ],
    })
], AppModule);
//# sourceMappingURL=App.module.js.map