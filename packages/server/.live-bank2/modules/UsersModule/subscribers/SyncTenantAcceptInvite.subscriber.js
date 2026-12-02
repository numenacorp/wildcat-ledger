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
exports.SyncTenantAcceptInviteSubscriber = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const events_1 = require("../../../common/events/events");
let SyncTenantAcceptInviteSubscriber = class SyncTenantAcceptInviteSubscriber {
    constructor(tenantUserModel) {
        this.tenantUserModel = tenantUserModel;
    }
    async syncTenantAcceptInvite({ inviteToken, user, }) {
        await this.tenantUserModel()
            .query()
            .where('systemUserId', inviteToken.userId)
            .update({
            ...(0, lodash_1.pick)(user, ['firstName', 'lastName', 'email', 'active']),
            inviteAcceptedAt: new Date(),
        });
    }
};
exports.SyncTenantAcceptInviteSubscriber = SyncTenantAcceptInviteSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inviteUser.acceptInvite),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncTenantAcceptInviteSubscriber.prototype, "syncTenantAcceptInvite", null);
exports.SyncTenantAcceptInviteSubscriber = SyncTenantAcceptInviteSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [Function])
], SyncTenantAcceptInviteSubscriber);
//# sourceMappingURL=SyncTenantAcceptInvite.subscriber.js.map