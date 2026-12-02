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
exports.EnsureUserVerifiedGuard = exports.IgnoreUserVerifiedRoute = exports.IS_IGNORE_USER_VERIFIED = void 0;
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const Auth_constants_1 = require("../Auth.constants");
exports.IS_IGNORE_USER_VERIFIED = 'IS_IGNORE_USER_VERIFIED';
const IgnoreUserVerifiedRoute = () => (0, common_1.SetMetadata)(exports.IS_IGNORE_USER_VERIFIED, true);
exports.IgnoreUserVerifiedRoute = IgnoreUserVerifiedRoute;
let EnsureUserVerifiedGuard = class EnsureUserVerifiedGuard {
    constructor(tenancyContext, reflector) {
        this.tenancyContext = tenancyContext;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const isIgnoredUserVerified = this.reflector.getAllAndOverride(exports.IS_IGNORE_USER_VERIFIED, [context.getHandler(), context.getClass()]);
        const isPublic = this.reflector.getAllAndOverride(Auth_constants_1.IS_PUBLIC_ROUTE, [context.getHandler(), context.getClass()]);
        if (isPublic || isIgnoredUserVerified) {
            return true;
        }
        const systemUser = await this.tenancyContext.getSystemUser();
        if (!systemUser.verified) {
            throw new common_1.UnauthorizedException(`The user is not verified yet, check out your mail inbox.`);
        }
        return true;
    }
};
exports.EnsureUserVerifiedGuard = EnsureUserVerifiedGuard;
exports.EnsureUserVerifiedGuard = EnsureUserVerifiedGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        core_1.Reflector])
], EnsureUserVerifiedGuard);
//# sourceMappingURL=EnsureUserVerified.guard.js.map