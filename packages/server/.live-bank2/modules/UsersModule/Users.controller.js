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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const Users_application_1 = require("./Users.application");
const EditUser_dto_1 = require("./dtos/EditUser.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const UserResponse_dto_1 = require("./dtos/UserResponse.dto");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let UsersController = class UsersController {
    constructor(usersApplication) {
        this.usersApplication = usersApplication;
    }
    async editUser(userId, editUserDTO) {
        await this.usersApplication.editUser(userId, editUserDTO);
        return {
            id: userId,
            message: 'The user has been edited successfully.',
        };
    }
    async deleteUser(userId) {
        await this.usersApplication.deleteUser(userId);
        return {
            id: userId,
            message: 'The user has been deleted successfully.',
        };
    }
    async getUser(userId) {
        return this.usersApplication.getUser(userId);
    }
    async listUsers(_pageSize, _page) {
        return this.usersApplication.getUsers();
    }
    async activateUser(userId) {
        await this.usersApplication.activateUser(userId);
        return {
            id: userId,
            message: 'The user has been activated successfully.',
        };
    }
    async inactivateUser(userId) {
        await this.usersApplication.inactivateUser(userId);
        return {
            id: userId,
            message: 'The user has been inactivated successfully.',
        };
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit details of the given user.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been edited successfully.',
        schema: {
            example: { id: 1, message: 'The user has been edited successfully.' },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditUser_dto_1.EditUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "editUser", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Soft deleting the given user.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been deleted successfully.',
        schema: {
            example: { id: 1, message: 'The user has been deleted successfully.' },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "deleteUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve user details of the given user id.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'User details retrieved successfully.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(UserResponse_dto_1.UserDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUser", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the list of users.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of users retrieved successfully.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(UserResponse_dto_1.UserDto) },
        },
    }),
    __param(0, (0, common_1.Query)('page_size')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "listUsers", null);
__decorate([
    (0, common_1.Put)(':id/activate'),
    (0, swagger_1.ApiOperation)({ summary: 'Activate the given user.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been activated successfully.',
        schema: {
            example: { id: 1, message: 'The user has been activated successfully.' },
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "activateUser", null);
__decorate([
    (0, common_1.Put)(':id/inactivate'),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate the given user.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been inactivated successfully.',
        schema: {
            example: {
                id: 1,
                message: 'The user has been inactivated successfully.',
            },
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "inactivateUser", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    (0, swagger_1.ApiTags)('Users'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.UserSeats),
    (0, swagger_1.ApiExtraModels)(UserResponse_dto_1.UserDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [Users_application_1.UsersApplication])
], UsersController);
//# sourceMappingURL=Users.controller.js.map