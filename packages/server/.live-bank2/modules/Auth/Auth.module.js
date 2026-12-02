"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const Auth_controller_1 = require("./Auth.controller");
const jwt_1 = require("@nestjs/jwt");
const Jwt_strategy_1 = require("./strategies/Jwt.strategy");
const AuthApplication_sevice_1 = require("./AuthApplication.sevice");
const AuthSendResetPassword_service_1 = require("./commands/AuthSendResetPassword.service");
const AuthResetPassword_service_1 = require("./commands/AuthResetPassword.service");
const AuthSignupConfirmResend_service_1 = require("./commands/AuthSignupConfirmResend.service");
const AuthSignupConfirm_service_1 = require("./commands/AuthSignupConfirm.service");
const AuthSignup_service_1 = require("./commands/AuthSignup.service");
const AuthSignin_service_1 = require("./commands/AuthSignin.service");
const PasswordReset_1 = require("./models/PasswordReset");
const TenantDBManager_module_1 = require("../TenantDBManager/TenantDBManager.module");
const AuthMailMessages_esrvice_1 = require("./AuthMailMessages.esrvice");
const Local_strategy_1 = require("./strategies/Local.strategy");
const Google_strategy_1 = require("./strategies/Google.strategy");
const GoogleOAuthState_store_1 = require("./strategies/GoogleOAuthState.store");
const Google_guard_1 = require("./guards/Google.guard");
const AuthGoogleSignin_service_1 = require("./commands/AuthGoogleSignin.service");
const passport_1 = require("@nestjs/passport");
const core_1 = require("@nestjs/core");
const jwt_guard_1 = require("./guards/jwt.guard");
const AuthMail_subscriber_1 = require("./subscribers/AuthMail.subscriber");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const Auth_constants_1 = require("./Auth.constants");
const SendResetPasswordMail_processor_1 = require("./processors/SendResetPasswordMail.processor");
const SendSignupVerificationMail_processor_1 = require("./processors/SendSignupVerificationMail.processor");
const Mail_module_1 = require("../Mail/Mail.module");
const config_1 = require("@nestjs/config");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const UserTenant_model_1 = require("../System/models/UserTenant.model");
const GetAuthMeta_service_1 = require("./queries/GetAuthMeta.service");
const Authed_controller_1 = require("./Authed.controller");
const GetAuthedAccount_service_1 = require("./queries/GetAuthedAccount.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const EnsureUserVerified_guard_1 = require("./guards/EnsureUserVerified.guard");
const AuthApiKey_guard_1 = require("./api-key/AuthApiKey.guard");
const MixedAuth_guard_1 = require("./api-key/MixedAuth.guard");
const AuthApiKey_strategy_1 = require("./api-key/AuthApiKey.strategy");
const ApiKey_model_1 = require("./models/ApiKey.model");
const AuthApiKeys_controllers_1 = require("./AuthApiKeys.controllers");
const AuthApiKeyAuthorization_service_1 = require("./commands/AuthApiKeyAuthorization.service");
const GenerateApiKey_service_1 = require("./commands/GenerateApiKey.service");
const GetApiKeys_service_1 = require("./queries/GetApiKeys.service");
const models = [
    (0, SystemModels_module_1.InjectSystemModel)(PasswordReset_1.PasswordReset),
    (0, SystemModels_module_1.InjectSystemModel)(ApiKey_model_1.ApiKeyModel),
    (0, SystemModels_module_1.InjectSystemModel)(UserTenant_model_1.UserTenant),
];
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        controllers: [Auth_controller_1.AuthController, Authed_controller_1.AuthedController, AuthApiKeys_controllers_1.AuthApiKeysController],
        imports: [
            Mail_module_1.MailModule,
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const secret = configService.get('jwt.secret');
                    if (!secret) {
                        throw new Error('APP_JWT_SECRET is not configured. The server refuses to sign or verify tokens with a default secret. Generate a strong secret (e.g. `openssl rand -base64 48`) and set it as APP_JWT_SECRET in your environment or .env file.');
                    }
                    return {
                        secret,
                        signOptions: {
                            expiresIn: '1d',
                            algorithm: 'HS384',
                            issuer: Auth_constants_1.JWT_ISSUER,
                            audience: Auth_constants_1.JWT_AUDIENCE,
                        },
                        verifyOptions: {
                            algorithms: ['HS384'],
                            issuer: Auth_constants_1.JWT_ISSUER,
                            audience: Auth_constants_1.JWT_AUDIENCE,
                        },
                    };
                },
            }),
            TenantDBManager_module_1.TenantDBManagerModule,
            Tenancy_module_1.TenancyModule,
            bullmq_1.BullModule.registerQueue({ name: Auth_constants_1.SendResetPasswordMailQueue }),
            bullmq_1.BullModule.registerQueue({ name: Auth_constants_1.SendSignupVerificationMailQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: Auth_constants_1.SendResetPasswordMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            nestjs_1.BullBoardModule.forFeature({
                name: Auth_constants_1.SendSignupVerificationMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        exports: [...models],
        providers: [
            ...models,
            Local_strategy_1.LocalStrategy,
            Jwt_strategy_1.JwtStrategy,
            Google_strategy_1.GoogleStrategy,
            GoogleOAuthState_store_1.GoogleOAuthStateStore,
            Google_guard_1.GoogleAuthGuard,
            AuthApplication_sevice_1.AuthenticationApplication,
            AuthSendResetPassword_service_1.AuthSendResetPasswordService,
            AuthResetPassword_service_1.AuthResetPasswordService,
            AuthSignupConfirmResend_service_1.AuthSignupConfirmResendService,
            AuthSignupConfirm_service_1.AuthSignupConfirmService,
            AuthSignup_service_1.AuthSignupService,
            AuthGoogleSignin_service_1.AuthGoogleSigninService,
            AuthSignin_service_1.AuthSigninService,
            AuthMailMessages_esrvice_1.AuthenticationMailMesssages,
            SendResetPasswordMail_processor_1.SendResetPasswordMailProcessor,
            SendSignupVerificationMail_processor_1.SendSignupVerificationMailProcessor,
            GetAuthMeta_service_1.GetAuthMetaService,
            GetAuthedAccount_service_1.GetAuthenticatedAccount,
            AuthApiKey_guard_1.ApiKeyAuthGuard,
            AuthApiKey_strategy_1.ApiKeyStrategy,
            AuthApiKeyAuthorization_service_1.AuthApiKeyAuthorizeService,
            GenerateApiKey_service_1.GenerateApiKey,
            GetApiKeys_service_1.GetApiKeysService,
            jwt_guard_1.JwtAuthGuard,
            {
                provide: core_1.APP_GUARD,
                useClass: MixedAuth_guard_1.MixedAuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: EnsureUserVerified_guard_1.EnsureUserVerifiedGuard,
            },
            AuthMail_subscriber_1.AuthMailSubscriber,
        ],
    })
], AuthModule);
//# sourceMappingURL=Auth.module.js.map