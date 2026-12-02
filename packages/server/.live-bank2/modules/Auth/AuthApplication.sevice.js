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
exports.AuthenticationApplication = void 0;
const common_1 = require("@nestjs/common");
const AuthSignin_service_1 = require("./commands/AuthSignin.service");
const AuthSignup_service_1 = require("./commands/AuthSignup.service");
const AuthSignupConfirm_service_1 = require("./commands/AuthSignupConfirm.service");
const AuthSignupConfirmResend_service_1 = require("./commands/AuthSignupConfirmResend.service");
const AuthSendResetPassword_service_1 = require("./commands/AuthSendResetPassword.service");
const AuthResetPassword_service_1 = require("./commands/AuthResetPassword.service");
const GetAuthMeta_service_1 = require("./queries/GetAuthMeta.service");
const GetAuthedAccount_service_1 = require("./queries/GetAuthedAccount.service");
let AuthenticationApplication = class AuthenticationApplication {
    constructor(authSigninService, authSignupService, authSignupConfirmService, authSignUpConfirmResendService, authResetPasswordService, authSendResetPasswordService, authGetMeta, getAuthedAccountService) {
        this.authSigninService = authSigninService;
        this.authSignupService = authSignupService;
        this.authSignupConfirmService = authSignupConfirmService;
        this.authSignUpConfirmResendService = authSignUpConfirmResendService;
        this.authResetPasswordService = authResetPasswordService;
        this.authSendResetPasswordService = authSendResetPasswordService;
        this.authGetMeta = authGetMeta;
        this.getAuthedAccountService = getAuthedAccountService;
    }
    async signIn(email, password) {
        return this.authSigninService.signin(email, password);
    }
    async signUp(signupDto) {
        return this.authSignupService.signUp(signupDto);
    }
    async signUpConfirm(email, token) {
        return this.authSignupConfirmService.signupConfirm(email, token);
    }
    async signUpConfirmResend() {
        return this.authSignUpConfirmResendService.signUpConfirmResend();
    }
    async sendResetPassword(email) {
        return this.authSendResetPasswordService.sendResetPassword(email);
    }
    async resetPassword(token, password) {
        return this.authResetPasswordService.resetPassword(token, password);
    }
    async getAuthMeta() {
        return this.authGetMeta.getAuthMeta();
    }
    getAuthedAccount() {
        return this.getAuthedAccountService.getAccount();
    }
};
exports.AuthenticationApplication = AuthenticationApplication;
exports.AuthenticationApplication = AuthenticationApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AuthSignin_service_1.AuthSigninService,
        AuthSignup_service_1.AuthSignupService,
        AuthSignupConfirm_service_1.AuthSignupConfirmService,
        AuthSignupConfirmResend_service_1.AuthSignupConfirmResendService,
        AuthResetPassword_service_1.AuthResetPasswordService,
        AuthSendResetPassword_service_1.AuthSendResetPasswordService,
        GetAuthMeta_service_1.GetAuthMetaService,
        GetAuthedAccount_service_1.GetAuthenticatedAccount])
], AuthenticationApplication);
//# sourceMappingURL=AuthApplication.sevice.js.map