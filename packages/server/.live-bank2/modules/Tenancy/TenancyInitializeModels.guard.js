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
exports.TenancyInitializeModelsGuard = exports.IgnoreTenantModelsInitialize = exports.IGNORE_TENANT_MODELS_INITIALIZE = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const Auth_constants_1 = require("../Auth/Auth.constants");
const TenantModelsInitialize_module_1 = require("./TenantModelsInitialize.module");
exports.IGNORE_TENANT_MODELS_INITIALIZE = 'IGNORE_TENANT_MODELS_INITIALIZE';
const IgnoreTenantModelsInitialize = () => (0, common_1.SetMetadata)(exports.IGNORE_TENANT_MODELS_INITIALIZE, true);
exports.IgnoreTenantModelsInitialize = IgnoreTenantModelsInitialize;
let TenancyInitializeModelsGuard = class TenancyInitializeModelsGuard {
    constructor(tenantModelsInit, reflector) {
        this.tenantModelsInit = tenantModelsInit;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(Auth_constants_1.IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]);
        if (isPublic) {
            return true;
        }
        const shouldIgnoreInitialization = this.reflector.getAllAndOverride(exports.IGNORE_TENANT_MODELS_INITIALIZE, [context.getHandler(), context.getClass()]);
        if (!shouldIgnoreInitialization) {
            try {
                await this.tenantModelsInit();
            }
            catch (error) {
                console.error('Failed to initialize tenant models:', error);
            }
        }
        return true;
    }
};
exports.TenancyInitializeModelsGuard = TenancyInitializeModelsGuard;
exports.TenancyInitializeModelsGuard = TenancyInitializeModelsGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantModelsInitialize_module_1.TENANT_MODELS_INIT)),
    __metadata("design:paramtypes", [Function, core_1.Reflector])
], TenancyInitializeModelsGuard);
//# sourceMappingURL=TenancyInitializeModels.guard.js.map