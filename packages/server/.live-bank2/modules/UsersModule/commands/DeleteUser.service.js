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
exports.DeleteUserService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const Users_constants_1 = require("../Users.constants");
let DeleteUserService = class DeleteUserService {
    constructor(tenantUserModel, eventEmitter) {
        this.tenantUserModel = tenantUserModel;
        this.eventEmitter = eventEmitter;
    }
    async deleteUser(userId) {
        const tenantUser = await this.tenantUserModel().query().findById(userId);
        if (tenantUser.isInviteAccepted) {
            await this.validateNotLastUserDelete();
        }
        await this.tenantUserModel().query().findById(userId).delete();
        await this.eventEmitter.emitAsync(events_1.events.tenantUser.onDeleted, {
            userId,
            tenantUser,
        });
    }
    async validateNotLastUserDelete() {
        const inviteAcceptedUsers = await this.tenantUserModel()
            .query()
            .select(['id'])
            .whereNotNull('invite_accepted_at');
        if (inviteAcceptedUsers.length === 1) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.CANNOT_DELETE_LAST_USER);
        }
    }
};
exports.DeleteUserService = DeleteUserService;
exports.DeleteUserService = DeleteUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2])
], DeleteUserService);
//# sourceMappingURL=DeleteUser.service.js.map