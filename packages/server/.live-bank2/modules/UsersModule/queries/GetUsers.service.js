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
exports.GetUsersService = void 0;
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
const User_transformer_1 = require("./User.transformer");
let GetUsersService = class GetUsersService {
    constructor(tenantUserModel, transformerInjectable) {
        this.tenantUserModel = tenantUserModel;
        this.transformerInjectable = transformerInjectable;
    }
    async getUsers() {
        const users = await this.tenantUserModel().query().withGraphFetched('role');
        return this.transformerInjectable.transform(users, new User_transformer_1.UserTransformer());
    }
};
exports.GetUsersService = GetUsersService;
exports.GetUsersService = GetUsersService = __decorate([
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetUsersService);
//# sourceMappingURL=GetUsers.service.js.map