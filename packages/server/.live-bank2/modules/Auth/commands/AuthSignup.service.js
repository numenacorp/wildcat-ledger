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
exports.AuthSignupService = void 0;
const crypto = require("crypto");
const moment = require("moment");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const SystemUser_1 = require("../../System/models/SystemUser");
const TenantsManager_1 = require("../../TenantDBManager/TenantsManager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const class_validator_1 = require("class-validator");
const Auth_constants_1 = require("../Auth.constants");
const Auth_utils_1 = require("../Auth.utils");
const nestjs_cls_1 = require("nestjs-cls");
let AuthSignupService = class AuthSignupService {
    constructor(configService, eventEmitter, tenantsManager, clsService, systemUserModel) {
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.tenantsManager = tenantsManager;
        this.clsService = clsService;
        this.systemUserModel = systemUserModel;
    }
    async signUp(signupDTO) {
        await this.validateSignupRestrictions(signupDTO.email);
        await this.validateEmailUniqiness(signupDTO.email);
        const hashedPassword = await (0, Auth_utils_1.hashPassword)(signupDTO.password);
        const signupConfirmation = this.configService.get('signupConfirmation');
        const verifyTokenCrypto = crypto.randomBytes(64).toString('hex');
        const verifiedEnabed = signupConfirmation.enabled ?? false;
        const verifyToken = verifiedEnabed ? verifyTokenCrypto : '';
        const verified = !verifiedEnabed;
        const inviteAcceptedAt = moment().format('YYYY-MM-DD');
        await this.eventEmitter.emitAsync(events_1.events.auth.signingUp, {
            signupDTO,
        });
        const tenant = await this.tenantsManager.createTenant();
        const user = await this.systemUserModel.query().insert({
            ...signupDTO,
            verifyToken,
            verified,
            active: true,
            password: hashedPassword,
            tenantId: tenant.id,
            inviteAcceptedAt,
        });
        this.clsService.set('userId', user.id);
        this.clsService.set('organizationId', tenant.organizationId);
        await this.eventEmitter.emitAsync(events_1.events.auth.signUp, {
            signupDTO,
            tenant,
            user,
        });
        return {
            userId: user.id,
            tenantId: user.tenantId,
            organizationId: tenant.organizationId,
        };
    }
    async signUpWithGoogle(googleUser) {
        await this.validateSignupRestrictions(googleUser.email);
        await this.validateEmailUniqiness(googleUser.email);
        const inviteAcceptedAt = moment().format('YYYY-MM-DD');
        const signupDTO = {
            email: googleUser.email,
            firstName: googleUser.firstName,
            lastName: googleUser.lastName,
            password: '',
        };
        const tenant = await this.tenantsManager.createTenant();
        const user = await this.systemUserModel.query().insert({
            firstName: googleUser.firstName,
            lastName: googleUser.lastName,
            email: googleUser.email,
            googleId: googleUser.googleId,
            verifyToken: '',
            verified: true,
            active: true,
            tenantId: tenant.id,
            inviteAcceptedAt,
        });
        this.clsService.set('userId', user.id);
        this.clsService.set('organizationId', tenant.organizationId);
        await this.eventEmitter.emitAsync(events_1.events.auth.signUp, {
            signupDTO,
            tenant,
            user,
        });
        return user;
    }
    async validateEmailUniqiness(email) {
        const isEmailExists = await this.systemUserModel.query().findOne({ email });
        if (isEmailExists) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.EMAIL_EXISTS, 'The given email address is already signed-up');
        }
    }
    async validateSignupRestrictions(email) {
        const signupRestrictions = this.configService.get('signupRestrictions');
        if (!signupRestrictions.disabled)
            return;
        if (!(0, class_validator_1.isEmpty)(signupRestrictions.allowedEmails) ||
            !(0, class_validator_1.isEmpty)(signupRestrictions.allowedDomains)) {
            const emailDomain = email.split('@').pop();
            const isAllowedEmail = signupRestrictions.allowedEmails.indexOf(email) !== -1;
            const isAllowedDomain = signupRestrictions.allowedDomains.some((domain) => emailDomain === domain);
            if (!isAllowedEmail && !isAllowedDomain) {
                throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.SIGNUP_RESTRICTED_NOT_ALLOWED, 'The given email address format is not allowed to signup.');
            }
        }
        else {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.SIGNUP_RESTRICTED, 'The sign-up is disabled');
        }
    }
};
exports.AuthSignupService = AuthSignupService;
exports.AuthSignupService = AuthSignupService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        event_emitter_1.EventEmitter2,
        TenantsManager_1.TenantsManagerService,
        nestjs_cls_1.ClsService, Object])
], AuthSignupService);
//# sourceMappingURL=AuthSignup.service.js.map