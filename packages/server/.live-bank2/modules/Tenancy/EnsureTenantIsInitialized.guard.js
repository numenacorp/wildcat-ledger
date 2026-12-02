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
exports.EnsureTenantIsInitializedGuard = exports.IgnoreTenantInitializedRoute = exports.IS_IGNORE_TENANT_INITIALIZED = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("./TenancyContext.service");
const core_1 = require("@nestjs/core");
const Auth_constants_1 = require("../Auth/Auth.constants");
const TenancyGlobal_guard_1 = require("./TenancyGlobal.guard");
exports.IS_IGNORE_TENANT_INITIALIZED = 'IS_IGNORE_TENANT_INITIALIZED';
const IgnoreTenantInitializedRoute = () => (0, common_1.SetMetadata)(exports.IS_IGNORE_TENANT_INITIALIZED, true);
exports.IgnoreTenantInitializedRoute = IgnoreTenantInitializedRoute;
let EnsureTenantIsInitializedGuard = class EnsureTenantIsInitializedGuard {
    constructor(tenancyContext, reflector) {
        this.tenancyContext = tenancyContext;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const isIgnoreEnsureTenantInitialized = this.reflector.getAllAndOverride(exports.IS_IGNORE_TENANT_INITIALIZED, [
            context.getHandler(),
            context.getClass(),
        ]);
        const isPublic = this.reflector.getAllAndOverride(Auth_constants_1.IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]);
        const isTenantAgnostic = this.reflector.getAllAndOverride(TenancyGlobal_guard_1.IS_TENANT_AGNOSTIC, [context.getHandler(), context.getClass()]);
        if (isPublic || isIgnoreEnsureTenantInitialized || isTenantAgnostic) {
            return true;
        }
        const tenant = await this.tenancyContext.getTenant();
        if (!tenant) {
            throw new common_1.UnauthorizedException({
                message: 'Tenant not found.',
                errors: [{ type: 'TENANT.NOT.FOUND' }],
            });
        }
        if (!tenant?.initializedAt) {
            throw new common_1.UnauthorizedException({
                statusCode: 400,
                error: 'Bad Request',
                message: 'Tenant database is not migrated with application schema yet.',
                errors: [{ type: 'TENANT.DATABASE.NOT.INITALIZED' }],
            });
        }
        return true;
    }
};
exports.EnsureTenantIsInitializedGuard = EnsureTenantIsInitializedGuard;
exports.EnsureTenantIsInitializedGuard = EnsureTenantIsInitializedGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        core_1.Reflector])
], EnsureTenantIsInitializedGuard);
//# sourceMappingURL=EnsureTenantIsInitialized.guard.js.map