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
exports.AuthGoogleSigninService = void 0;
const common_1 = require("@nestjs/common");
const SystemUser_1 = require("../../System/models/SystemUser");
const AuthSignup_service_1 = require("./AuthSignup.service");
const Auth_constants_1 = require("../Auth.constants");
let AuthGoogleSigninService = class AuthGoogleSigninService {
    constructor(systemUserModel, authSignupService) {
        this.systemUserModel = systemUserModel;
        this.authSignupService = authSignupService;
    }
    async validateGoogleProfile(profile) {
        const googleId = profile.id;
        const primaryEmail = profile.emails?.[0];
        const email = primaryEmail?.value?.trim().toLowerCase();
        if (!googleId) {
            throw new common_1.UnauthorizedException('The Google account id is missing.');
        }
        if (!email || primaryEmail?.verified === false) {
            throw new common_1.UnauthorizedException('The Google account does not expose a verified email address.');
        }
        const linkedUser = await this.systemUserModel.query().findOne({ googleId });
        if (linkedUser) {
            this.assertUserIsActive(linkedUser);
            return linkedUser;
        }
        const existingUser = await this.systemUserModel.query().findOne({ email });
        if (existingUser) {
            this.assertUserIsActive(existingUser);
            if (existingUser.googleId && existingUser.googleId !== googleId) {
                throw new common_1.UnauthorizedException('This email address is linked to a different Google account.');
            }
            const linkedUser = await this.systemUserModel
                .query()
                .patchAndFetchById(existingUser.id, {
                googleId,
                verified: true,
                verifyToken: '',
            });
            return linkedUser;
        }
        return this.authSignupService.signUpWithGoogle({
            googleId,
            email,
            firstName: profile.name?.givenName ?? '',
            lastName: profile.name?.familyName ?? '',
        });
    }
    assertUserIsActive(user) {
        if (user.active === false) {
            throw new common_1.UnauthorizedException({
                message: 'The user account is inactive.',
                errors: [{ type: Auth_constants_1.ERRORS.USER_INACTIVE }],
            });
        }
    }
};
exports.AuthGoogleSigninService = AuthGoogleSigninService;
exports.AuthGoogleSigninService = AuthGoogleSigninService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [Object, AuthSignup_service_1.AuthSignupService])
], AuthGoogleSigninService);
//# sourceMappingURL=AuthGoogleSignin.service.js.map