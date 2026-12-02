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
exports.EnsureTenantIsSeededGuard = exports.IgnoreTenantSeededRoute = exports.IS_IGNORE_TENANT_SEEDED = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("./TenancyContext.service");
const core_1 = require("@nestjs/core");
const Auth_constants_1 = require("../Auth/Auth.constants");
const TenancyGlobal_guard_1 = require("./TenancyGlobal.guard");
exports.IS_IGNORE_TENANT_SEEDED = 'IS_IGNORE_TENANT_SEEDED';
const IgnoreTenantSeededRoute = () => (0, common_1.SetMetadata)(exports.IS_IGNORE_TENANT_SEEDED, true);
exports.IgnoreTenantSeededRoute = IgnoreTenantSeededRoute;
let EnsureTenantIsSeededGuard = class EnsureTenantIsSeededGuard {
    constructor(tenancyContext, reflector) {
        this.tenancyContext = tenancyContext;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(Auth_constants_1.IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]);
        const isIgnoreEnsureTenantSeeded = this.reflector.getAllAndOverride(exports.IS_IGNORE_TENANT_SEEDED, [
            context.getHandler(),
            context.getClass(),
        ]);
        const isTenantAgnostic = this.reflector.getAllAndOverride(TenancyGlobal_guard_1.IS_TENANT_AGNOSTIC, [context.getHandler(), context.getClass()]);
        if (isPublic || isIgnoreEnsureTenantSeeded || isTenantAgnostic) {
            return true;
        }
        const tenant = await this.tenancyContext.getTenant();
        if (!tenant) {
            throw new common_1.UnauthorizedException({
                message: 'Tenant not found.',
                errors: [{ type: 'TENANT.NOT.FOUND' }],
            });
        }
        if (!tenant.seededAt) {
            throw new common_1.UnauthorizedException({
                message: 'Tenant database is not seeded with initial data yet.',
                errors: [{ type: 'TENANT.DATABASE.NOT.SEED' }],
            });
        }
        return true;
    }
};
exports.EnsureTenantIsSeededGuard = EnsureTenantIsSeededGuard;
exports.EnsureTenantIsSeededGuard = EnsureTenantIsSeededGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        core_1.Reflector])
], EnsureTenantIsSeededGuard);
//# sourceMappingURL=EnsureTenantIsSeeded.guards.js.map