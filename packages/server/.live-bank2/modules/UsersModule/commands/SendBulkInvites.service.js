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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendBulkInvitesService = void 0;
const common_1 = require("@nestjs/common");
const InviteUser_service_1 = require("./InviteUser.service");
let SendBulkInvitesService = class SendBulkInvitesService {
    constructor(inviteTenantUserService) {
        this.inviteTenantUserService = inviteTenantUserService;
    }
    async sendBulkInvites(bulkSendInviteDTO) {
        const invitedUsers = [];
        const failedInvites = [];
        for (const invite of bulkSendInviteDTO.invites) {
            try {
                const result = await this.inviteTenantUserService.sendInvite(invite);
                invitedUsers.push(result.invitedUser);
            }
            catch (error) {
                failedInvites.push({
                    email: invite.email,
                    error: this.getErrorMessage(error),
                });
            }
        }
        return { invitedUsers, failedInvites };
    }
    getErrorMessage(error) {
        if (error instanceof Error && error.message) {
            return error.message;
        }
        return 'Failed to send invitation';
    }
};
exports.SendBulkInvitesService = SendBulkInvitesService;
exports.SendBulkInvitesService = SendBulkInvitesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InviteUser_service_1.InviteTenantUserService])
], SendBulkInvitesService);
//# sourceMappingURL=SendBulkInvites.service.js.map