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
exports.AuthorizationGuard = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const TenantAbilities_1 = require("./TenantAbilities");
const TenantUser_model_1 = require("../Tenancy/TenancyModels/models/TenantUser.model");
let AuthorizationGuard = class AuthorizationGuard {
    constructor(clsService, tenantUserModel) {
        this.clsService = clsService;
        this.tenantUserModel = tenantUserModel;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const userId = this.clsService.get('userId');
        const organizationId = this.clsService.get('organizationId');
        const isCacheable = organizationId != null && userId != null;
        if (isCacheable) {
            const cachedAbility = (0, TenantAbilities_1.getCachedAbility)(organizationId, userId);
            if (cachedAbility) {
                request.ability = cachedAbility;
                return true;
            }
        }
        const ability = await this.getAbilityForUser();
        request.ability = ability;
        if (isCacheable) {
            (0, TenantAbilities_1.cacheAbility)(organizationId, userId, ability);
        }
        return true;
    }
    async getAbilityForUser() {
        const userId = this.clsService.get('userId');
        const tenantUser = await this.tenantUserModel()
            .query()
            .findOne('systemUserId', userId)
            .withGraphFetched('role.permissions');
        return (0, TenantAbilities_1.getAbilityForRole)(tenantUser.role);
    }
};
exports.AuthorizationGuard = AuthorizationGuard;
exports.AuthorizationGuard = AuthorizationGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService, Function])
], AuthorizationGuard);
//# sourceMappingURL=Authorization.guard.js.map