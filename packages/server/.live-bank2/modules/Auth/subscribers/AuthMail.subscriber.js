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
exports.AuthMailSubscriber = void 0;
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const Auth_constants_1 = require("../Auth.constants");
let AuthMailSubscriber = class AuthMailSubscriber {
    constructor(sendResetPasswordMailQueue, sendSignupVerificationMailQueue) {
        this.sendResetPasswordMailQueue = sendResetPasswordMailQueue;
        this.sendSignupVerificationMailQueue = sendSignupVerificationMailQueue;
    }
    async handleSignupSendVerificationMail(payload) {
        try {
            await this.sendSignupVerificationMailQueue.add(Auth_constants_1.SendSignupVerificationMailJob, {
                email: payload.user.email,
                fullName: payload.user.firstName,
                token: payload.user.verifyToken,
            }, {
                delay: 0,
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async handleSendResetPasswordMail(payload) {
        await this.sendResetPasswordMailQueue.add(Auth_constants_1.SendResetPasswordMailJob, {
            user: payload.user,
            token: payload.token,
        }, {
            delay: 0,
        });
    }
};
exports.AuthMailSubscriber = AuthMailSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.auth.signUp),
    (0, event_emitter_1.OnEvent)(events_1.events.auth.signUpConfirmResended),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthMailSubscriber.prototype, "handleSignupSendVerificationMail", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.auth.sendResetPassword),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthMailSubscriber.prototype, "handleSendResetPasswordMail", null);
exports.AuthMailSubscriber = AuthMailSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_2.InjectQueue)(Auth_constants_1.SendResetPasswordMailQueue)),
    __param(1, (0, bullmq_2.InjectQueue)(Auth_constants_1.SendSignupVerificationMailQueue)),
    __metadata("design:paramtypes", [bullmq_1.Queue,
        bullmq_1.Queue])
], AuthMailSubscriber);
//# sourceMappingURL=AuthMail.subscriber.js.map