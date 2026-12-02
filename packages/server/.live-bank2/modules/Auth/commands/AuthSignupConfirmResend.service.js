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
exports.AuthSignupConfirmResendService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const SystemUser_1 = require("../../System/models/SystemUser");
const ServiceError_1 = require("../../Items/ServiceError");
const Auth_constants_1 = require("../Auth.constants");
const events_1 = require("../../../common/events/events");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let AuthSignupConfirmResendService = class AuthSignupConfirmResendService {
    constructor(eventPublisher, tenancyContext, systemUserModel) {
        this.eventPublisher = eventPublisher;
        this.tenancyContext = tenancyContext;
        this.systemUserModel = systemUserModel;
    }
    async signUpConfirmResend() {
        const user = await this.tenancyContext.getSystemUser();
        if (user.verified) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.USER_ALREADY_VERIFIED);
        }
        if (!user.verifyToken) {
            throw new ServiceError_1.ServiceError(Auth_constants_1.ERRORS.USER_ALREADY_VERIFIED);
        }
        await this.eventPublisher.emitAsync(events_1.events.auth.signUpConfirmResended, {
            user,
        });
    }
};
exports.AuthSignupConfirmResendService = AuthSignupConfirmResendService;
exports.AuthSignupConfirmResendService = AuthSignupConfirmResendService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Object])
], AuthSignupConfirmResendService);
//# sourceMappingURL=AuthSignupConfirmResend.service.js.map