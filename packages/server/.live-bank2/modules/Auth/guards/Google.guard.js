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
var GoogleAuthGuard_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const passport_1 = require("@nestjs/passport");
const Auth_utils_1 = require("../Auth.utils");
const Auth_constants_1 = require("../Auth.constants");
const OAUTH_ERROR_CODE_PATTERN = /^[a-z0-9_]{1,64}$/i;
let GoogleAuthGuard = GoogleAuthGuard_1 = class GoogleAuthGuard extends (0, passport_1.AuthGuard)('google') {
    constructor(configService) {
        super();
        this.configService = configService;
        this.logger = new common_1.Logger(GoogleAuthGuard_1.name);
    }
    canActivate(context) {
        if (!this.configService.get('google.enabled')) {
            throw new common_1.ServiceUnavailableException('Google sign-in is not configured on this instance.');
        }
        return super.canActivate(context);
    }
    getAuthenticateOptions() {
        return { prompt: 'select_account' };
    }
    handleRequest(err, user, info, context) {
        if (err || !user) {
            const response = context.switchToHttp().getResponse();
            const failureRedirectUrl = this.configService.get('google.failureRedirectUrl');
            if (err) {
                this.logger.warn(`Google authentication failed: ${err instanceof Error ? err.message : String(err)}`);
            }
            if (!response.headersSent) {
                response.redirect((0, Auth_utils_1.buildUrlWithQuery)(failureRedirectUrl, {
                    error: this.resolveFailureReason(err, info),
                }));
            }
            return null;
        }
        return user;
    }
    resolveFailureReason(err, info) {
        if (err instanceof common_1.HttpException) {
            const body = err.getResponse();
            const errorType = typeof body === 'object' && body !== null
                ? body.errors?.[0]?.type
                : undefined;
            return errorType === Auth_constants_1.ERRORS.USER_INACTIVE
                ? 'account_inactive'
                : 'google_auth_failed';
        }
        const infoMessage = info?.message;
        if (!err &&
            typeof infoMessage === 'string' &&
            OAUTH_ERROR_CODE_PATTERN.test(infoMessage)) {
            return infoMessage;
        }
        return 'google_auth_failed';
    }
};
exports.GoogleAuthGuard = GoogleAuthGuard;
exports.GoogleAuthGuard = GoogleAuthGuard = GoogleAuthGuard_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GoogleAuthGuard);
//# sourceMappingURL=Google.guard.js.map