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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const swagger_1 = require("@nestjs/swagger");
const config_1 = require("@nestjs/config");
const jwt_guard_1 = require("./guards/jwt.guard");
const AuthApplication_sevice_1 = require("./AuthApplication.sevice");
const AuthSignup_dto_1 = require("./dtos/AuthSignup.dto");
const AuthSignin_dto_1 = require("./dtos/AuthSignin.dto");
const AuthSignupVerify_dto_1 = require("./dtos/AuthSignupVerify.dto");
const AuthSendResetPassword_dto_1 = require("./dtos/AuthSendResetPassword.dto");
const AuthResetPassword_dto_1 = require("./dtos/AuthResetPassword.dto");
const AuthSigninResponse_dto_1 = require("./dtos/AuthSigninResponse.dto");
const AuthMetaResponse_dto_1 = require("./dtos/AuthMetaResponse.dto");
const Local_guard_1 = require("./guards/Local.guard");
const Google_guard_1 = require("./guards/Google.guard");
const AuthSignin_service_1 = require("./commands/AuthSignin.service");
const Auth_utils_1 = require("./Auth.utils");
let AuthController = class AuthController {
    constructor(authApp, authSignin, configService) {
        this.authApp = authApp;
        this.authSignin = authSignin;
        this.configService = configService;
    }
    async signin(req, signinDto) {
        const { user } = req;
        const tenant = await this.authSignin.resolveSigninTenant(user);
        if (!tenant) {
            throw new common_1.UnauthorizedException({
                message: 'No active workspace available. Please contact the administrator.',
                errors: [{ type: 'ORGANIZATION.INACTIVE' }],
            });
        }
        return {
            accessToken: this.authSignin.signToken(user, signinDto?.rememberMe),
            organizationId: tenant.organizationId,
            tenantId: tenant.id,
            userId: user.id,
        };
    }
    signup(req, signupDto) {
        return this.authApp.signUp(signupDto);
    }
    signupConfirm(body) {
        return this.authApp.signUpConfirm(body.email, body.token);
    }
    sendResetPassword(body) {
        return this.authApp.sendResetPassword(body.email);
    }
    resetPassword(token, body) {
        return this.authApp.resetPassword(token, body.password);
    }
    meta() {
        return this.authApp.getAuthMeta();
    }
    googleAuth() {
    }
    async googleAuthCallback(req, res) {
        if (res.headersSent || !req.user) {
            return;
        }
        const { user } = req;
        const tenant = await this.authSignin.resolveSigninTenant(user);
        const failureRedirectUrl = this.configService.get('google.failureRedirectUrl');
        if (!tenant) {
            res.redirect((0, Auth_utils_1.buildUrlWithQuery)(failureRedirectUrl, {
                error: 'no_active_workspace',
            }));
            return;
        }
        const successRedirectUrl = this.configService.get('google.successRedirectUrl');
        res.redirect((0, Auth_utils_1.buildUrlWithQuery)(successRedirectUrl, {
            token: this.authSignin.signToken(user),
            user_id: user.id,
            tenant_id: tenant.id,
            organization_id: tenant.organizationId,
        }));
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('/signin'),
    (0, common_1.UseGuards)(Local_guard_1.LocalAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Sign in a user' }),
    (0, swagger_1.ApiBody)({ type: AuthSignin_dto_1.AuthSigninDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sign-in successful. Returns access token and tenant/organization IDs.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(AuthSigninResponse_dto_1.AuthSigninResponseDto) },
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AuthSignin_dto_1.AuthSigninDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signin", null);
__decorate([
    (0, common_1.Post)('/signup'),
    (0, swagger_1.ApiOperation)({ summary: 'Sign up a new user' }),
    (0, swagger_1.ApiBody)({ type: AuthSignup_dto_1.AuthSignupDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Sign-up initiated. Check email for confirmation.',
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AuthSignup_dto_1.AuthSignupDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "signup", null);
__decorate([
    (0, common_1.Post)('/signup/verify'),
    (0, swagger_1.ApiOperation)({ summary: 'Confirm user signup' }),
    (0, swagger_1.ApiBody)({ type: AuthSignupVerify_dto_1.AuthSignupVerifyDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Signup confirmed successfully.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AuthSignupVerify_dto_1.AuthSignupVerifyDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "signupConfirm", null);
__decorate([
    (0, common_1.Post)('/send_reset_password'),
    (0, swagger_1.ApiOperation)({ summary: 'Send reset password email' }),
    (0, swagger_1.ApiBody)({ type: AuthSendResetPassword_dto_1.AuthSendResetPasswordDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Reset password email sent if the account exists.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AuthSendResetPassword_dto_1.AuthSendResetPasswordDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "sendResetPassword", null);
__decorate([
    (0, common_1.Post)('/reset_password/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Reset password using token' }),
    (0, swagger_1.ApiParam)({
        name: 'token',
        description: 'Reset password token from email link',
    }),
    (0, swagger_1.ApiBody)({ type: AuthResetPassword_dto_1.AuthResetPasswordDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Password reset successfully.' }),
    __param(0, (0, common_1.Param)('token')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, AuthResetPassword_dto_1.AuthResetPasswordDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Get)('/meta'),
    (0, swagger_1.ApiOperation)({ summary: 'Get auth metadata (e.g. signup disabled)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Auth metadata for the login/signup page.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(AuthMetaResponse_dto_1.AuthMetaResponseDto) },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "meta", null);
__decorate([
    (0, common_1.UseGuards)(Google_guard_1.GoogleAuthGuard),
    (0, common_1.Get)('/google'),
    (0, swagger_1.ApiOperation)({ summary: 'Start sign-in with Google' }),
    (0, swagger_1.ApiResponse)({
        status: 302,
        description: 'Redirects the browser to the Google consent screen.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "googleAuth", null);
__decorate([
    (0, common_1.UseGuards)(Google_guard_1.GoogleAuthGuard),
    (0, common_1.Get)('/google/callback'),
    (0, swagger_1.ApiOperation)({ summary: 'Google OAuth callback' }),
    (0, swagger_1.ApiResponse)({
        status: 302,
        description: 'Redirects to the web app with a JWT access token or an error code.',
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "googleAuthCallback", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('/auth'),
    (0, swagger_1.ApiTags)('Auth'),
    (0, swagger_1.ApiExtraModels)(AuthSigninResponse_dto_1.AuthSigninResponseDto, AuthMetaResponse_dto_1.AuthMetaResponseDto),
    (0, jwt_guard_1.PublicRoute)(),
    (0, throttler_1.Throttle)({ auth: {} }),
    __metadata("design:paramtypes", [AuthApplication_sevice_1.AuthenticationApplication,
        AuthSignin_service_1.AuthSigninService,
        config_1.ConfigService])
], AuthController);
//# sourceMappingURL=Auth.controller.js.map