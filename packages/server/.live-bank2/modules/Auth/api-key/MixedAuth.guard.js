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
exports.MixedAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../guards/jwt.guard");
const AuthApiKey_guard_1 = require("./AuthApiKey.guard");
const Auth_utils_1 = require("../Auth.utils");
let MixedAuthGuard = class MixedAuthGuard {
    constructor(jwtGuard, apiKeyGuard) {
        this.jwtGuard = jwtGuard;
        this.apiKeyGuard = apiKeyGuard;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const apiKey = (0, Auth_utils_1.getAuthApiKey)(request.headers['authorization'] || '');
        if (apiKey) {
            return this.apiKeyGuard.canActivate(context);
        }
        else {
            return this.jwtGuard.canActivate(context);
        }
    }
};
exports.MixedAuthGuard = MixedAuthGuard;
exports.MixedAuthGuard = MixedAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_guard_1.JwtAuthGuard,
        AuthApiKey_guard_1.ApiKeyAuthGuard])
], MixedAuthGuard);
//# sourceMappingURL=MixedAuth.guard.js.map