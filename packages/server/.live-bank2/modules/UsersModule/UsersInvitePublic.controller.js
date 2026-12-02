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
exports.UsersInvitePublicController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_guard_1 = require("../Auth/guards/jwt.guard");
const Users_application_1 = require("./Users.application");
const InviteUser_dto_1 = require("./dtos/InviteUser.dto");
let UsersInvitePublicController = class UsersInvitePublicController {
    constructor(usersApplication) {
        this.usersApplication = usersApplication;
    }
    async acceptInvite(token, inviteUserDTO) {
        await this.usersApplication.acceptInvite(token, inviteUserDTO);
        return {
            message: 'The invitation has been accepted successfully.',
        };
    }
    async checkInvite(token) {
        const inviteDetails = await this.usersApplication.checkInvite(token);
        return inviteDetails;
    }
};
exports.UsersInvitePublicController = UsersInvitePublicController;
__decorate([
    (0, common_1.Post)('accept/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Accept a user invitation.' }),
    __param(0, (0, common_1.Param)('token')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, InviteUser_dto_1.InviteUserDto]),
    __metadata("design:returntype", Promise)
], UsersInvitePublicController.prototype, "acceptInvite", null);
__decorate([
    (0, common_1.Get)('check/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Check if an invitation token is valid.' }),
    __param(0, (0, common_1.Param)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersInvitePublicController.prototype, "checkInvite", null);
exports.UsersInvitePublicController = UsersInvitePublicController = __decorate([
    (0, common_1.Controller)('invite'),
    (0, swagger_1.ApiTags)('Users'),
    (0, jwt_guard_1.PublicRoute)(),
    __metadata("design:paramtypes", [Users_application_1.UsersApplication])
], UsersInvitePublicController);
//# sourceMappingURL=UsersInvitePublic.controller.js.map