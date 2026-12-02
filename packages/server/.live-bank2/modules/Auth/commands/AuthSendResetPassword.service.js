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
exports.AuthSendResetPasswordService = void 0;
const crypto = require("crypto");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const PasswordReset_1 = require("../models/PasswordReset");
const SystemUser_1 = require("../../System/models/SystemUser");
const events_1 = require("../../../common/events/events");
let AuthSendResetPasswordService = class AuthSendResetPasswordService {
    constructor(eventPublisher, resetPasswordModel, systemUserModel) {
        this.eventPublisher = eventPublisher;
        this.resetPasswordModel = resetPasswordModel;
        this.systemUserModel = systemUserModel;
    }
    async sendResetPassword(email) {
        const user = await this.systemUserModel.query().findOne({ email });
        if (!user)
            return;
        const token = crypto.randomBytes(32).toString('hex');
        await this.eventPublisher.emitAsync(events_1.events.auth.sendingResetPassword, {
            user,
            token,
        });
        await this.deletePasswordResetToken(email);
        await this.resetPasswordModel.query().insert({ email, token });
        await this.eventPublisher.emitAsync(events_1.events.auth.sendResetPassword, {
            user,
            token,
        });
    }
    async deletePasswordResetToken(email) {
        return this.resetPasswordModel.query().where('email', email).delete();
    }
};
exports.AuthSendResetPasswordService = AuthSendResetPasswordService;
exports.AuthSendResetPasswordService = AuthSendResetPasswordService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PasswordReset_1.PasswordReset.name)),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Object, Object])
], AuthSendResetPasswordService);
//# sourceMappingURL=AuthSendResetPassword.service.js.map