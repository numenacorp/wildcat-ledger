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
exports.SyncSystemSendInviteSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const InviteUser_model_1 = require("../models/InviteUser.model");
const SystemUser_1 = require("../../System/models/SystemUser");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let SyncSystemSendInviteSubscriber = class SyncSystemSendInviteSubscriber {
    constructor(tenantUserModel, systemUserModel, inviteModel, eventEmitter, tenancyContext) {
        this.tenantUserModel = tenantUserModel;
        this.systemUserModel = systemUserModel;
        this.inviteModel = inviteModel;
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
        this.clearInviteTokensByUserId = async (tenantId, userId) => {
            await this.inviteModel
                .query()
                .where({
                userId,
                tenantId,
            })
                .delete();
        };
    }
    async syncSendInviteSystem({ inviteToken, user, invitingUser, }) {
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const tenantId = authorizedUser.tenantId;
        const systemUser = await this.systemUserModel.query().insert({
            email: user.email,
            active: user.active,
            tenantId,
            verified: true,
        });
        const invite = await this.inviteModel.query().insert({
            email: user.email,
            tenantId,
            userId: systemUser.id,
            token: inviteToken,
        });
        await this.tenantUserModel().query().findById(user.id).patch({
            systemUserId: systemUser.id,
        });
        await this.eventEmitter.emitAsync(events_1.events.inviteUser.sendInviteTenantSynced, {
            invite,
            user,
            invitingUser,
        });
    }
    async syncResendInviteSystemUser({ inviteToken, user, }) {
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const tenantId = authorizedUser.tenantId;
        await this.clearInviteTokensByUserId(tenantId, user.systemUserId);
        const _invite = await this.inviteModel.query().insert({
            email: user.email,
            tenantId,
            userId: user.systemUserId,
            token: inviteToken,
        });
    }
};
exports.SyncSystemSendInviteSubscriber = SyncSystemSendInviteSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inviteUser.sendInvite),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncSystemSendInviteSubscriber.prototype, "syncSendInviteSystem", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inviteUser.resendInvite),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncSystemSendInviteSubscriber.prototype, "syncResendInviteSystemUser", null);
exports.SyncSystemSendInviteSubscriber = SyncSystemSendInviteSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __param(1, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(2, (0, common_1.Inject)(InviteUser_model_1.UserInvite.name)),
    __metadata("design:paramtypes", [Function, Object, Object, event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext])
], SyncSystemSendInviteSubscriber);
//# sourceMappingURL=SyncSystemSendInvite.subscriber.js.map