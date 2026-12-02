"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemModelsModule = exports.InjectSystemModel = void 0;
const objection_1 = require("objection");
const common_1 = require("@nestjs/common");
const PlanSubscription_1 = require("../../Subscription/models/PlanSubscription");
const TenantModel_1 = require("../models/TenantModel");
const SystemDB_constants_1 = require("../SystemDB/SystemDB.constants");
const SystemModels_constants_1 = require("./SystemModels.constants");
const SystemUser_1 = require("../models/SystemUser");
const TenantMetadataModel_1 = require("../models/TenantMetadataModel");
const UserTenant_model_1 = require("../models/UserTenant.model");
const Tenant_repository_1 = require("../repositories/Tenant.repository");
const models = [
    SystemUser_1.SystemUser,
    PlanSubscription_1.PlanSubscription,
    TenantModel_1.TenantModel,
    TenantMetadataModel_1.TenantMetadata,
    UserTenant_model_1.UserTenant,
];
const modelProviders = models.map((model) => {
    return {
        provide: model.name,
        useValue: model,
    };
});
const InjectSystemModel = (model) => ({
    useValue: model,
    provide: model.name,
});
exports.InjectSystemModel = InjectSystemModel;
const providers = [
    ...modelProviders,
    {
        provide: SystemModels_constants_1.SystemModelsConnection,
        inject: [SystemDB_constants_1.SystemKnexConnection],
        useFactory: async (systemKnex) => {
            objection_1.Model.knex(systemKnex);
        },
    },
];
let SystemModelsModule = class SystemModelsModule {
};
exports.SystemModelsModule = SystemModelsModule;
exports.SystemModelsModule = SystemModelsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [...providers, Tenant_repository_1.TenantRepository],
        exports: [...providers, Tenant_repository_1.TenantRepository],
    })
], SystemModelsModule);
//# sourceMappingURL=SystemModels.module.js.map