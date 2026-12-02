"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenancyModule = void 0;
const common_1 = require("@nestjs/common");
const EnsureTenantIsInitialized_guard_1 = require("./EnsureTenantIsInitialized.guard");
const TenancyGlobal_guard_1 = require("./TenancyGlobal.guard");
const EnsureTenantIsSeeded_guards_1 = require("./EnsureTenantIsSeeded.guards");
const core_1 = require("@nestjs/core");
const TenancyContext_service_1 = require("./TenancyContext.service");
const TenancyInitializeModels_guard_1 = require("./TenancyInitializeModels.guard");
let TenancyModule = class TenancyModule {
};
exports.TenancyModule = TenancyModule;
exports.TenancyModule = TenancyModule = __decorate([
    (0, common_1.Module)({
        exports: [TenancyContext_service_1.TenancyContext],
        providers: [
            TenancyContext_service_1.TenancyContext,
            {
                provide: core_1.APP_GUARD,
                useClass: TenancyGlobal_guard_1.TenancyGlobalGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: EnsureTenantIsInitialized_guard_1.EnsureTenantIsInitializedGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: EnsureTenantIsSeeded_guards_1.EnsureTenantIsSeededGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: TenancyInitializeModels_guard_1.TenancyInitializeModelsGuard,
            },
        ],
    })
], TenancyModule);
//# sourceMappingURL=Tenancy.module.js.map