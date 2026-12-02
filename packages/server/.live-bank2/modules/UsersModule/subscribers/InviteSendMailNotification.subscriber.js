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
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
const Users_constants_1 = require("../Users.constants");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let InviteSendMainNotificationSubscribe = class InviteSendMainNotificationSubscribe {
    constructor(sendInviteMailQueue, tenancyContext) {
        this.sendInviteMailQueue = sendInviteMailQueue;
        this.tenancyContext = tenancyContext;
    }
    async sendMailNotification({ invite, user: _user, invitingUser, }) {
        const tenant = await this.tenancyContext.getTenant();
        const authedUser = await this.tenancyContext.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = authedUser.id;
        await this.sendInviteMailQueue.add(Users_constants_1.SendInviteUserMailJob, {
            fromUser: invitingUser,
            invite,
            userId,
            organizationId,
        });
    }
};
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inviteUser.sendInviteTenantSynced),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InviteSendMainNotificationSubscribe.prototype, "sendMailNotification", null);
InviteSendMainNotificationSubscribe = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(Users_constants_1.SendInviteUserMailQueue)),
    __metadata("design:paramtypes", [bullmq_2.Queue,
        TenancyContext_service_1.TenancyContext])
], InviteSendMainNotificationSubscribe);
exports.default = InviteSendMainNotificationSubscribe;
//# sourceMappingURL=InviteSendMailNotification.subscriber.js.map