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
exports.EditUserService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const ServiceError_1 = require("../../Items/ServiceError");
const Users_constants_1 = require("../Users.constants");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let EditUserService = class EditUserService {
    constructor(tenantUserModel, eventEmitter, tenancyContext) {
        this.tenantUserModel = tenantUserModel;
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
    }
    async editUser(userId, editUserDTO) {
        const { email } = editUserDTO;
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const oldTenantUser = await this.tenantUserModel()
            .query()
            .findById(userId)
            .throwIfNotFound();
        this.validateMutateRoleNotAuthorizedUser(oldTenantUser, editUserDTO, authorizedUser);
        await this.validateUserEmailUniquiness(email, userId);
        const tenantUser = await this.tenantUserModel()
            .query()
            .updateAndFetchById(userId, {
            firstName: editUserDTO.firstName,
            lastName: editUserDTO.lastName,
            email: editUserDTO.email,
            roleId: editUserDTO.roleId,
        });
        await this.eventEmitter.emitAsync(events_1.events.tenantUser.onEdited, {
            userId,
            editUserDTO,
            tenantUser,
            oldTenantUser,
        });
        return tenantUser;
    }
    async validateUserEmailUniquiness(email, userId) {
        const userByEmail = await this.tenantUserModel()
            .query()
            .findOne('email', email)
            .whereNot('id', userId);
        if (userByEmail) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.EMAIL_ALREADY_EXISTS);
        }
    }
    validateMutateRoleNotAuthorizedUser(oldTenantUser, editUserDTO, authorizedUser) {
        if (authorizedUser.id === oldTenantUser.systemUserId &&
            editUserDTO.roleId !== oldTenantUser.roleId) {
            throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.CANNOT_AUTHORIZED_USER_MUTATE_ROLE);
        }
    }
};
exports.EditUserService = EditUserService;
exports.EditUserService = EditUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext])
], EditUserService);
//# sourceMappingURL=EditUser.service.js.map