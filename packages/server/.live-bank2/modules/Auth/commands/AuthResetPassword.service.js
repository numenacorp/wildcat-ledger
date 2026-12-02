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
exports.AuthResetPasswordService = void 0;
const moment = require("moment");
const config_1 = require("@nestjs/config");
const common_1 = require("@nestjs/common");
const SystemUser_1 = require("../../System/models/SystemUser");
const PasswordReset_1 = require("../models/PasswordReset");
const ServiceError_1 = require("../../Items/ServiceError");
const Auth_constants_1 = require("../Auth.constants");
const Auth_utils_1 = require("../Auth.utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let AuthResetPasswordService = class AuthResetPasswordService {
    constructor(configService, eventEmitter, systemUserModel, passwordResetModel) {
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.systemUserModel = systemUserModel;
        this.passwordResetModel = passwordResetModel;
    }
    async resetPassword(token, password) {
        const tokenModel = await this.passwordResetModel
            .query()
            .findOne('token', token);
        if (!tokenModel) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.TOKEN_INVALID);
        }
        const resetPasswordSeconds = this.configService.get('auth.resetPasswordSeconds');
        if (moment().diff(tokenModel.createdAt, 'seconds') > resetPasswordSeconds) {
            await this.deletePasswordResetToken(tokenModel.email);
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.TOKEN_EXPIRED);
        }
        const user = await this.systemUserModel
            .query()
            .findOne({ email: tokenModel.email });
        if (!user) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.USER_NOT_FOUND);
        }
        const hashedPassword = await (0, Auth_utils_1.hashPassword)(password);
        await this.systemUserModel
            .query()
            .findById(user.id)
            .update({ password: hashedPassword });
        await this.deletePasswordResetToken(tokenModel.email);
        await this.eventEmitter.emitAsync(events_1.events.auth.resetPassword, {
            user,
            token,
            password,
        });
    }
    async deletePasswordResetToken(email) {
        return PasswordReset_1.PasswordReset.query().where('email', email).delete();
    }
};
exports.AuthResetPasswordService = AuthResetPasswordService;
exports.AuthResetPasswordService = AuthResetPasswordService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(3, (0, common_1.Inject)(PasswordReset_1.PasswordReset.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        event_emitter_1.EventEmitter2, Object, Object])
], AuthResetPasswordService);
//# sourceMappingURL=AuthResetPassword.service.js.map