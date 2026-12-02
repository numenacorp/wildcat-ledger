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
exports.ActivateUserService = void 0;
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const Users_constants_1 = require("../Users.constants");
let ActivateUserService = class ActivateUserService {
    constructor(tenantUserModel, tenancyContext, eventEmitter) {
        this.tenantUserModel = tenantUserModel;
        this.tenancyContext = tenancyContext;
        this.eventEmitter = eventEmitter;
    }
    async activateUser(userId) {
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const authorizedTenantUser = await this.tenantUserModel()
            .query()
            .findOne({ systemUserId: authorizedUser.id })
            .throwIfNotFound();
        this.throwErrorIfUserSameAuthorizedUser(userId, authorizedTenantUser);
        const tenantUser = await this.tenantUserModel().query().findById(userId);
        this.throwErrorIfUserActive(tenantUser);
        await this.tenantUserModel()
            .query()
            .findById(userId)
            .update({ active: true });
        await this.eventEmitter.emitAsync(events_1.events.tenantUser.onActivated, {
            userId,
            tenantUser,
        });
    }
    throwErrorIfUserActive(user) {
        if (user.active) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.USER_ALREADY_ACTIVE);
        }
    }
    throwErrorIfUserSameAuthorizedUser(userId, authorizedUser) {
        if (Number(userId) === authorizedUser.id) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.USER_SAME_THE_AUTHORIZED_USER);
        }
    }
};
exports.ActivateUserService = ActivateUserService;
exports.ActivateUserService = ActivateUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [Function, TenancyContext_service_1.TenancyContext,
        event_emitter_1.EventEmitter2])
], ActivateUserService);
//# sourceMappingURL=ActivateUser.service.js.map