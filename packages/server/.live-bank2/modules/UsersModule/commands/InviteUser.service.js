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
exports.InviteTenantUserService = void 0;
const common_1 = require("@nestjs/common");
const crypto = require("crypto");
const moment = require("moment");
const Users_constants_1 = require("../Users.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const Role_model_1 = require("../../Roles/models/Role.model");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let InviteTenantUserService = class InviteTenantUserService {
    constructor(eventEmitter, tenancyContext, tenantUserModel, roleModel) {
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
        this.tenantUserModel = tenantUserModel;
        this.roleModel = roleModel;
        this.validateInviteUserNotAccept = (user) => {
            if (user.inviteAcceptedAt) {
                throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.USER_RECENTLY_INVITED);
            }
        };
        this.validateUserInviteThrottle = (user) => {
            const PARSE_FORMAT = 'M/D/YYYY, H:mm:ss A';
            const beforeTime = moment().subtract(5, 'minutes');
            if (moment(user.invitedAt, PARSE_FORMAT).isAfter(beforeTime)) {
                throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.USER_RECENTLY_INVITED);
            }
        };
        this.getUserByIdOrThrowError = async (userId) => {
            const user = await this.tenantUserModel().query().findById(userId);
            if (!user) {
                throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.USER_NOT_FOUND);
            }
            return user;
        };
    }
    async sendInvite(sendInviteDTO) {
        const _role = await this.roleModel().query().findById(sendInviteDTO.roleId);
        await this.validateUserEmailNotExists(sendInviteDTO.email);
        const inviteToken = crypto.randomBytes(32).toString('hex');
        const user = await this.tenantUserModel().query().insertAndFetch({
            email: sendInviteDTO.email,
            roleId: sendInviteDTO.roleId,
            active: true,
            invitedAt: new Date(),
        });
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const invitingUser = await this.tenantUserModel()
            .query()
            .findOne({ systemUserId: authorizedUser.id });
        await this.eventEmitter.emitAsync(events_1.events.inviteUser.sendInvite, {
            inviteToken,
            user,
            invitingUser,
        });
        return { invitedUser: user };
    }
    async resendInvite(userId) {
        const user = await this.getUserByIdOrThrowError(userId);
        this.validateUserInviteThrottle(user);
        this.validateInviteUserNotAccept(user);
        const inviteToken = crypto.randomBytes(32).toString('hex');
        await this.eventEmitter.emitAsync(events_1.events.inviteUser.resendInvite, {
            user,
            inviteToken,
        });
        return { user };
    }
    async validateUserEmailNotExists(email) {
        const foundUser = await this.tenantUserModel()
            .query()
            .findOne('email', email);
        if (foundUser) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.EMAIL_EXISTS);
        }
    }
};
exports.InviteTenantUserService = InviteTenantUserService;
exports.InviteTenantUserService = InviteTenantUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __param(3, (0, common_1.Inject)(Role_model_1.Role.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Function, Function])
], InviteTenantUserService);
//# sourceMappingURL=InviteUser.service.js.map