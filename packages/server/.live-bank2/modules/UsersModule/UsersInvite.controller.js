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
exports.UsersInviteController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const Users_application_1 = require("./Users.application");
const InviteUser_dto_1 = require("./dtos/InviteUser.dto");
const SkipSubscriptionCheck_decorator_1 = require("../Subscription/decorators/SkipSubscriptionCheck.decorator");
let UsersInviteController = class UsersInviteController {
    constructor(usersApplication) {
        this.usersApplication = usersApplication;
    }
    async sendInvite(sendInviteDTO) {
        const result = await this.usersApplication.sendInvite(sendInviteDTO);
        return {
            invitedUser: result.invitedUser,
            message: 'The invitation has been sent successfully.',
        };
    }
    async resendInvite(userId) {
        const result = await this.usersApplication.resendInvite(userId);
        return {
            user: result.user,
            message: 'The invitation has been resent successfully.',
        };
    }
    async sendBulkInvites(bulkSendInviteDTO) {
        const result = await this.usersApplication.sendBulkInvites(bulkSendInviteDTO);
        return {
            invitedUsers: result.invitedUsers,
            failedInvites: result.failedInvites,
            message: 'Bulk invitations processed.',
        };
    }
};
exports.UsersInviteController = UsersInviteController;
__decorate([
    (0, common_1.Patch)(),
    (0, swagger_1.ApiOperation)({ summary: 'Send an invitation to a new user.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [InviteUser_dto_1.SendInviteUserDto]),
    __metadata("design:returntype", Promise)
], UsersInviteController.prototype, "sendInvite", null);
__decorate([
    (0, common_1.Post)('users/:id/resend'),
    (0, swagger_1.ApiOperation)({ summary: 'Resend an invitation to an existing user.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersInviteController.prototype, "resendInvite", null);
__decorate([
    (0, common_1.Post)('bulk'),
    (0, swagger_1.ApiOperation)({ summary: 'Send invitations to multiple users.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [InviteUser_dto_1.BulkSendInviteUserDto]),
    __metadata("design:returntype", Promise)
], UsersInviteController.prototype, "sendBulkInvites", null);
exports.UsersInviteController = UsersInviteController = __decorate([
    (0, common_1.Controller)('invite'),
    (0, swagger_1.ApiTags)('Users'),
    (0, SkipSubscriptionCheck_decorator_1.SkipSubscriptionCheck)(),
    __metadata("design:paramtypes", [Users_application_1.UsersApplication])
], UsersInviteController);
//# sourceMappingURL=UsersInvite.controller.js.map