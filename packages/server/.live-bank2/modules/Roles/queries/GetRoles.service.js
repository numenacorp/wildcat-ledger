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
exports.GetRolesService = void 0;
const common_1 = require("@nestjs/common");
const Role_model_1 = require("../models/Role.model");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const RoleTransformer_1 = require("./RoleTransformer");
let GetRolesService = class GetRolesService {
    constructor(transformer, roleModel) {
        this.transformer = transformer;
        this.roleModel = roleModel;
        this.getRoles = async () => {
            const roles = await this.roleModel()
                .query()
                .withGraphFetched('permissions');
            return this.transformer.transform(roles, new RoleTransformer_1.RoleTransformer());
        };
    }
};
exports.GetRolesService = GetRolesService;
exports.GetRolesService = GetRolesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Role_model_1.Role.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRolesService);
//# sourceMappingURL=GetRoles.service.js.map