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
exports.AuthSigninService = void 0;
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const SystemUser_1 = require("../../System/models/SystemUser");
const TenantModel_1 = require("../../System/models/TenantModel");
const UserTenant_model_1 = require("../../System/models/UserTenant.model");
const Auth_constants_1 = require("../Auth.constants");
const InvalidEmailPassword_exception_1 = require("../exceptions/InvalidEmailPassword.exception");
const UserNotFound_exception_1 = require("../exceptions/UserNotFound.exception");
let AuthSigninService = class AuthSigninService {
    constructor(systemUserModel, tenantModel, userTenantModel, jwtService, clsService) {
        this.systemUserModel = systemUserModel;
        this.tenantModel = tenantModel;
        this.userTenantModel = userTenantModel;
        this.jwtService = jwtService;
        this.clsService = clsService;
    }
    async signin(email, password) {
        let user;
        try {
            user = await this.systemUserModel
                .query()
                .findOne({ email })
                .throwIfNotFound();
        }
        catch (_err) {
            throw new InvalidEmailPassword_exception_1.InvalidEmailPasswordException(email);
        }
        if (!user.password || !(await user.checkPassword(password))) {
            throw new InvalidEmailPassword_exception_1.InvalidEmailPasswordException(email);
        }
        return user;
    }
    async verifyPayload(payload) {
        if (payload.iss !== Auth_constants_1.JWT_ISSUER || payload.aud !== Auth_constants_1.JWT_AUDIENCE) {
            throw new common_1.UnauthorizedException('Invalid token claims.');
        }
        let user;
        try {
            user = await this.systemUserModel
                .query()
                .findOne({ id: Number(payload.sub) })
                .throwIfNotFound();
            this.clsService.set('userId', user.id);
        }
        catch (_error) {
            throw new UserNotFound_exception_1.UserNotFoundException(String(payload.sub));
        }
        return payload;
    }
    async resolveSigninTenant(user) {
        if (user.defaultTenantId) {
            const tenant = await this.tryGetActiveTenantForUser(user.id, user.defaultTenantId);
            if (tenant)
                return tenant;
        }
        if (user.tenantId) {
            const tenant = await this.tryGetActiveTenantForUser(user.id, user.tenantId);
            if (tenant)
                return tenant;
        }
        const memberships = await this.userTenantModel
            .query()
            .where('userId', user.id)
            .withGraphFetched('tenant')
            .orderBy('id', 'asc');
        const active = memberships.find((m) => m.tenant?.isActive);
        return active?.tenant ?? null;
    }
    async tryGetActiveTenantForUser(userId, tenantId) {
        const membership = await this.userTenantModel
            .query()
            .where({ userId, tenantId })
            .withGraphFetched('tenant')
            .first();
        if (!membership?.tenant?.isActive)
            return null;
        return membership.tenant;
    }
    signToken(user, rememberMe = false) {
        const payload = {
            sub: String(user.id),
        };
        const expiresIn = rememberMe ? '30d' : '1d';
        return this.jwtService.sign(payload, {
            expiresIn,
            issuer: Auth_constants_1.JWT_ISSUER,
            audience: Auth_constants_1.JWT_AUDIENCE,
        });
    }
};
exports.AuthSigninService = AuthSigninService;
exports.AuthSigninService = AuthSigninService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(1, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(2, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __metadata("design:paramtypes", [Object, Object, Object, jwt_1.JwtService,
        nestjs_cls_1.ClsService])
], AuthSigninService);
//# sourceMappingURL=AuthSignin.service.js.map