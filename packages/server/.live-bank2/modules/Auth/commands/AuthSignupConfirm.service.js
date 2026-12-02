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
exports.AuthSignupConfirmService = void 0;
const ServiceError_1 = require("../../Items/ServiceError");
const SystemUser_1 = require("../../System/models/SystemUser");
const common_1 = require("@nestjs/common");
const Auth_constants_1 = require("../Auth.constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let AuthSignupConfirmService = class AuthSignupConfirmService {
    constructor(eventPublisher, systemUserModel) {
        this.eventPublisher = eventPublisher;
        this.systemUserModel = systemUserModel;
    }
    async signupConfirm(email, verifyToken) {
        const foundUser = await this.systemUserModel
            .query()
            .findOne({ email, verifyToken });
        if (!foundUser) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.SIGNUP_CONFIRM_TOKEN_INVALID);
        }
        const userId = foundUser.id;
        await this.eventPublisher.emitAsync(events_1.events.auth.signUpConfirming, {
            email,
            verifyToken,
            userId,
        });
        const updatedUser = await this.systemUserModel
            .query()
            .patchAndFetchById(foundUser.id, {
            verified: true,
            verifyToken: '',
        });
        await this.eventPublisher.emitAsync(events_1.events.auth.signUpConfirmed, {
            email,
            verifyToken,
            userId,
        });
        return updatedUser;
    }
};
exports.AuthSignupConfirmService = AuthSignupConfirmService;
exports.AuthSignupConfirmService = AuthSignupConfirmService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Object])
], AuthSignupConfirmService);
//# sourceMappingURL=AuthSignupConfirm.service.js.map