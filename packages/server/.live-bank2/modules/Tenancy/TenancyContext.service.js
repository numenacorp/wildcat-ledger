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
exports.TenancyContext = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const SystemUser_1 = require("../System/models/SystemUser");
const TenantModel_1 = require("../System/models/TenantModel");
let TenancyContext = class TenancyContext {
    constructor(cls, systemUserModel, systemTenantModel) {
        this.cls = cls;
        this.systemUserModel = systemUserModel;
        this.systemTenantModel = systemTenantModel;
    }
    getTenant(withMetadata = false) {
        const organizationId = this.cls.get('organizationId');
        if (!organizationId) {
            throw new Error('Tenant not found');
        }
        const query = this.systemTenantModel.query().findOne({ organizationId });
        if (withMetadata) {
            query.withGraphFetched('metadata');
        }
        return query;
    }
    async getTenantMetadata() {
        const tenant = await this.getTenant(true);
        return tenant?.metadata;
    }
    getSystemUser() {
        const userId = this.cls.get('userId');
        return this.systemUserModel.query().findById(userId);
    }
    async getTenantJobPayload() {
        const tenant = await this.getTenant();
        const user = await this.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        return { organizationId, userId };
    }
};
exports.TenancyContext = TenancyContext;
exports.TenancyContext = TenancyContext = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(2, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService, Object, Object])
], TenancyContext);
//# sourceMappingURL=TenancyContext.service.js.map