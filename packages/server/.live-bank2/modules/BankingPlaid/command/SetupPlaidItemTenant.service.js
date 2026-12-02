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
exports.SetupPlaidItemTenantService = void 0;
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const SystemPlaidItem_1 = require("../models/SystemPlaidItem");
const TenantModel_1 = require("../../System/models/TenantModel");
const SystemUser_1 = require("../../System/models/SystemUser");
let SetupPlaidItemTenantService = class SetupPlaidItemTenantService {
    constructor(clsService, systemPlaidItemModel, tenantModel, systemUserModel) {
        this.clsService = clsService;
        this.systemPlaidItemModel = systemPlaidItemModel;
        this.tenantModel = tenantModel;
        this.systemUserModel = systemUserModel;
    }
    async setupPlaidTenant(plaidItemId, callback) {
        const plaidItem = await this.systemPlaidItemModel
            .query()
            .findOne({ plaidItemId });
        if (!plaidItem) {
            throw new Error('Plaid item not found');
        }
        const tenant = await this.tenantModel
            .query()
            .findOne({ id: plaidItem.tenantId })
            .throwIfNotFound();
        const user = await this.systemUserModel
            .query()
            .findOne({
            tenantId: tenant.id,
        })
            .modify('active')
            .throwIfNotFound();
        this.clsService.set('organizationId', tenant.organizationId);
        this.clsService.set('userId', user.id);
        return callback();
    }
};
exports.SetupPlaidItemTenantService = SetupPlaidItemTenantService;
exports.SetupPlaidItemTenantService = SetupPlaidItemTenantService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SystemPlaidItem_1.SystemPlaidItem.name)),
    __param(2, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(3, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService, Object, Object, Object])
], SetupPlaidItemTenantService);
//# sourceMappingURL=SetupPlaidItemTenant.service.js.map