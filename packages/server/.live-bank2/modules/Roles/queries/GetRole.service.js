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
exports.GetRoleService = void 0;
const AbilitySchema_1 = require("../AbilitySchema");
const RoleTransformer_1 = require("./RoleTransformer");
const Role_model_1 = require("../models/Role.model");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const ServiceError_1 = require("../../Items/ServiceError");
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const utils_1 = require("../utils");
let GetRoleService = class GetRoleService {
    constructor(transformer, roleModel) {
        this.transformer = transformer;
        this.roleModel = roleModel;
        this.validateInvalidPermissions = (permissions) => {
            const invalidPerms = (0, utils_1.getInvalidPermissions)(AbilitySchema_1.AbilitySchema, permissions);
            if (invalidPerms.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVALIDATE_PERMISSIONS, null, {
                    invalidPermissions: invalidPerms,
                });
            }
        };
    }
    async getRole(roleId) {
        const role = await this.roleModel()
            .query()
            .findById(roleId)
            .withGraphFetched('permissions')
            .throwIfNotFound();
        return this.transformer.transform(role, new RoleTransformer_1.RoleTransformer());
    }
};
exports.GetRoleService = GetRoleService;
exports.GetRoleService = GetRoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Role_model_1.Role.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRoleService);
//# sourceMappingURL=GetRole.service.js.map