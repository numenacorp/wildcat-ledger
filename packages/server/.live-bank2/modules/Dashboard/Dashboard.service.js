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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const FeaturesManager_1 = require("../Features/FeaturesManager");
const config_1 = require("@nestjs/config");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const TenantUser_model_1 = require("../Tenancy/TenancyModels/models/TenantUser.model");
let DashboardService = class DashboardService {
    constructor(featuresManager, configService, tenancyContext, tenantUserModel) {
        this.featuresManager = featuresManager;
        this.configService = configService;
        this.tenancyContext = tenancyContext;
        this.tenantUserModel = tenantUserModel;
        this.getBootMeta = async () => {
            const abilities = await this.getBootAbilities();
            const features = await this.featuresManager.all();
            return {
                abilities,
                features,
                isBigcapitalCloud: !!this.configService.get('cloud.hostedOnCloud'),
            };
        };
        this.transformRoleAbility = (permissions) => {
            return permissions
                .filter((permission) => permission.value)
                .map((permission) => ({
                subject: permission.subject,
                action: permission.ability,
            }));
        };
        this.getBootAbilities = async () => {
            const authorizedUser = await this.tenancyContext.getSystemUser();
            const tenantUser = await this.tenantUserModel()
                .query()
                .findOne('systemUserId', authorizedUser.id)
                .withGraphFetched('role.permissions')
                .throwIfNotFound();
            return tenantUser.role.slug === 'admin'
                ? [{ subject: 'all', action: 'manage' }]
                : this.transformRoleAbility(tenantUser.role.permissions);
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    __param(3, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [FeaturesManager_1.FeaturesManager,
        config_1.ConfigService,
        TenancyContext_service_1.TenancyContext, Function])
], DashboardService);
//# sourceMappingURL=Dashboard.service.js.map