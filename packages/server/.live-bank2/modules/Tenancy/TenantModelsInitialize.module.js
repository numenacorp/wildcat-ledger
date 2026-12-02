"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantModelsInitializeModule = exports.TENANT_MODELS_INIT = void 0;
const core_1 = require("@nestjs/core");
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const objection_1 = require("objection");
const TenancyDB_constants_1 = require("./TenancyDB/TenancyDB.constants");
const RegisteredModels = [
    'SaleInvoice',
    'Bill',
    'Expense',
    'BankTransaction',
    'MatchedBankTransaction',
    'ManualJournalEntry',
    'Account',
    'UncategorizedBankTransaction',
    'RecognizedBankTransaction',
];
exports.TENANT_MODELS_INIT = 'TENANT_MODELS_INIT';
const provider = nestjs_cls_1.ClsModule.forFeatureAsync({
    provide: exports.TENANT_MODELS_INIT,
    inject: [TenancyDB_constants_1.TENANCY_DB_CONNECTION, core_1.ModuleRef],
    useFactory: (tenantKnex, moduleRef) => async () => {
        const knexInstance = tenantKnex();
        const contextId = core_1.ContextIdFactory.create();
        const models = await Promise.all(RegisteredModels.map((model) => {
            return moduleRef.resolve(model, contextId, { strict: false });
        }));
        const modelsInstances = models.map((model) => model());
        if (modelsInstances.length > 0) {
            try {
                await (0, objection_1.initialize)(knexInstance, modelsInstances);
            }
            catch (error) {
                console.error('Error initializing models:', error);
                throw error;
            }
        }
        return true;
    },
    strict: true,
    type: 'function',
});
let TenantModelsInitializeModule = class TenantModelsInitializeModule {
};
exports.TenantModelsInitializeModule = TenantModelsInitializeModule;
exports.TenantModelsInitializeModule = TenantModelsInitializeModule = __decorate([
    (0, common_1.Module)({
        imports: [provider],
        exports: [provider],
    }),
    (0, common_1.Global)()
], TenantModelsInitializeModule);
//# sourceMappingURL=TenantModelsInitialize.module.js.map