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
exports.SyncTenantUserMutateSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const SystemUser_1 = require("../../System/models/SystemUser");
const events_1 = require("../../../common/events/events");
let SyncTenantUserMutateSubscriber = class SyncTenantUserMutateSubscriber {
    constructor(systemUserModel) {
        this.systemUserModel = systemUserModel;
    }
    async syncSystemUserOnceEdited({ tenantUser }) {
        await this.systemUserModel
            .query()
            .where('id', tenantUser.systemUserId)
            .patch({
            firstName: tenantUser.firstName,
            lastName: tenantUser.lastName,
            email: tenantUser.email,
            active: tenantUser.active,
        });
    }
    async syncSystemUserOnceActivated({ tenantUser, }) {
        await this.systemUserModel
            .query()
            .where('id', tenantUser.systemUserId)
            .patch({
            active: true,
        });
    }
    async syncSystemUserOnceInactivated({ tenantUser, }) {
        await this.systemUserModel
            .query()
            .where('id', tenantUser.systemUserId)
            .patch({
            active: false,
        });
    }
};
exports.SyncTenantUserMutateSubscriber = SyncTenantUserMutateSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.tenantUser.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncTenantUserMutateSubscriber.prototype, "syncSystemUserOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.tenantUser.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncTenantUserMutateSubscriber.prototype, "syncSystemUserOnceActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.tenantUser.onInactivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyncTenantUserMutateSubscriber.prototype, "syncSystemUserOnceInactivated", null);
exports.SyncTenantUserMutateSubscriber = SyncTenantUserMutateSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [Object])
], SyncTenantUserMutateSubscriber);
//# sourceMappingURL=SyncTenantUserSaved.subscriber.js.map