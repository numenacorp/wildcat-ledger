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
exports.TenancyGlobalGuard = exports.TenantAgnosticRoute = exports.IS_TENANT_AGNOSTIC = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const nestjs_cls_1 = require("nestjs-cls");
const Auth_constants_1 = require("../Auth/Auth.constants");
const Auth_utils_1 = require("../Auth/Auth.utils");
const UserTenant_model_1 = require("../System/models/UserTenant.model");
const TenantModel_1 = require("../System/models/TenantModel");
exports.IS_TENANT_AGNOSTIC = 'IS_TENANT_AGNOSTIC';
const TenantAgnosticRoute = () => (0, common_1.SetMetadata)(exports.IS_TENANT_AGNOSTIC, true);
exports.TenantAgnosticRoute = TenantAgnosticRoute;
let TenancyGlobalGuard = class TenancyGlobalGuard {
    constructor(userTenantModel, tenantModel, reflector, clsService) {
        this.userTenantModel = userTenantModel;
        this.tenantModel = tenantModel;
        this.reflector = reflector;
        this.clsService = clsService;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const organizationId = request.headers['organization-id'];
        const authorization = request.headers['authorization']?.trim();
        const isAuthApiKey = !!(0, Auth_utils_1.getAuthApiKey)(authorization || '');
        const isPublic = this.reflector.getAllAndOverride(Auth_constants_1.IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]);
        const isTenantAgnostic = this.reflector.getAllAndOverride(exports.IS_TENANT_AGNOSTIC, [context.getHandler(), context.getClass()]);
        if (isPublic || isTenantAgnostic || isAuthApiKey) {
            return true;
        }
        if (!organizationId) {
            throw new common_1.UnauthorizedException('Organization ID is required.');
        }
        const userId = this.clsService.get('userId');
        const tenant = await this.tenantModel.query().findOne({ organizationId });
        if (!tenant) {
            throw new common_1.UnauthorizedException('Organization not found.');
        }
        const membership = await this.userTenantModel
            .query()
            .findOne({ userId, tenantId: tenant.id });
        if (!membership) {
            throw new common_1.UnauthorizedException('You do not have access to this organization.');
        }
        return true;
    }
};
exports.TenancyGlobalGuard = TenancyGlobalGuard;
exports.TenancyGlobalGuard = TenancyGlobalGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(1, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [Object, Object, core_1.Reflector,
        nestjs_cls_1.ClsService])
], TenancyGlobalGuard);
//# sourceMappingURL=TenancyGlobal.guard.js.map