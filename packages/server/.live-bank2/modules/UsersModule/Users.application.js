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
exports.UsersApplication = void 0;
const common_1 = require("@nestjs/common");
const ActivateUser_service_1 = require("./commands/ActivateUser.service");
const DeleteUser_service_1 = require("./commands/DeleteUser.service");
const EditUser_service_1 = require("./commands/EditUser.service");
const InactivateUser_service_1 = require("./commands/InactivateUser.service");
const GetUser_service_1 = require("./queries/GetUser.service");
const AcceptInviteUser_service_1 = require("./commands/AcceptInviteUser.service");
const GetUsers_service_1 = require("./queries/GetUsers.service");
const InviteUser_service_1 = require("./commands/InviteUser.service");
const SendBulkInvites_service_1 = require("./commands/SendBulkInvites.service");
let UsersApplication = class UsersApplication {
    constructor(activateUserService, deleteUserService, editUserService, inactivateUserService, getUserService, getUsersService, acceptInviteUserService, inviteservice, sendBulkInvitesService) {
        this.activateUserService = activateUserService;
        this.deleteUserService = deleteUserService;
        this.editUserService = editUserService;
        this.inactivateUserService = inactivateUserService;
        this.getUserService = getUserService;
        this.getUsersService = getUsersService;
        this.acceptInviteUserService = acceptInviteUserService;
        this.inviteservice = inviteservice;
        this.sendBulkInvitesService = sendBulkInvitesService;
    }
    async activateUser(userId) {
        return this.activateUserService.activateUser(userId);
    }
    async inactivateUser(userId) {
        return this.inactivateUserService.inactivateUser(userId);
    }
    async editUser(userId, editUserDTO) {
        return this.editUserService.editUser(userId, editUserDTO);
    }
    async deleteUser(userId) {
        return this.deleteUserService.deleteUser(userId);
    }
    async getUser(userId) {
        return this.getUserService.getUser(userId);
    }
    async getUsers() {
        return this.getUsersService.getUsers();
    }
    async acceptInvite(token, inviteUserDTO) {
        return this.acceptInviteUserService.acceptInvite(token, inviteUserDTO);
    }
    async checkInvite(token) {
        return this.acceptInviteUserService.checkInvite(token);
    }
    async sendInvite(sendInviteDTO) {
        return this.inviteservice.sendInvite(sendInviteDTO);
    }
    async resendInvite(userId) {
        return this.inviteservice.resendInvite(userId);
    }
    async sendBulkInvites(bulkSendInviteDTO) {
        return this.sendBulkInvitesService.sendBulkInvites(bulkSendInviteDTO);
    }
};
exports.UsersApplication = UsersApplication;
exports.UsersApplication = UsersApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ActivateUser_service_1.ActivateUserService,
        DeleteUser_service_1.DeleteUserService,
        EditUser_service_1.EditUserService,
        InactivateUser_service_1.InactivateUserService,
        GetUser_service_1.GetUserService,
        GetUsers_service_1.GetUsersService,
        AcceptInviteUser_service_1.AcceptInviteUserService,
        InviteUser_service_1.InviteTenantUserService,
        SendBulkInvites_service_1.SendBulkInvitesService])
], UsersApplication);
//# sourceMappingURL=Users.application.js.map