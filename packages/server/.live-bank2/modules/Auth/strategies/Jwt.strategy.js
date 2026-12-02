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
exports.JwtStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_jwt_1 = require("passport-jwt");
const AuthSignin_service_1 = require("../commands/AuthSignin.service");
const config_1 = require("@nestjs/config");
const Auth_constants_1 = require("../Auth.constants");
let JwtStrategy = class JwtStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy, 'jwt') {
    constructor(authSigninService, configService) {
        const secretOrKey = configService.get('jwt.secret');
        if (!secretOrKey) {
            throw new Error('APP_JWT_SECRET is not configured. Generate a strong secret (e.g. `openssl rand -base64 48`) and set it as APP_JWT_SECRET in your environment or .env file.');
        }
        super({
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey,
            issuer: Auth_constants_1.JWT_ISSUER,
            audience: Auth_constants_1.JWT_AUDIENCE,
            algorithms: ['HS384'],
        });
        this.authSigninService = authSigninService;
        this.configService = configService;
    }
    validate(payload) {
        return this.authSigninService.verifyPayload(payload);
    }
};
exports.JwtStrategy = JwtStrategy;
exports.JwtStrategy = JwtStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AuthSignin_service_1.AuthSigninService,
        config_1.ConfigService])
], JwtStrategy);
//# sourceMappingURL=Jwt.strategy.js.map