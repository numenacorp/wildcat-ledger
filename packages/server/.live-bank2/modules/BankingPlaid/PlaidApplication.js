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
exports.PlaidApplication = void 0;
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const GetPlaidLinkToken_service_1 = require("./queries/GetPlaidLinkToken.service");
const PlaidItem_1 = require("./command/PlaidItem");
const PlaidWebhooks_1 = require("./command/PlaidWebhooks");
const SystemPlaidItem_1 = require("./models/SystemPlaidItem");
const TenantModel_1 = require("../System/models/TenantModel");
const SystemUser_1 = require("../System/models/SystemUser");
let PlaidApplication = class PlaidApplication {
    constructor(getLinkTokenService, plaidItemService, plaidWebhooks, clsService, systemPlaidItemModel, tenantModel, systemUserModel) {
        this.getLinkTokenService = getLinkTokenService;
        this.plaidItemService = plaidItemService;
        this.plaidWebhooks = plaidWebhooks;
        this.clsService = clsService;
        this.systemPlaidItemModel = systemPlaidItemModel;
        this.tenantModel = tenantModel;
        this.systemUserModel = systemUserModel;
    }
    getLinkToken() {
        return this.getLinkTokenService.getLinkToken();
    }
    exchangeToken(itemDTO) {
        return this.plaidItemService.item(itemDTO);
    }
    webhooks(plaidItemId, webhookType, webhookCode) {
        return this.plaidWebhooks.webhooks(plaidItemId, webhookType, webhookCode);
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
exports.PlaidApplication = PlaidApplication;
exports.PlaidApplication = PlaidApplication = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(SystemPlaidItem_1.SystemPlaidItem.name)),
    __param(5, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(6, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [GetPlaidLinkToken_service_1.PlaidLinkTokenService,
        PlaidItem_1.PlaidItemService,
        PlaidWebhooks_1.PlaidWebooks,
        nestjs_cls_1.ClsService, Object, Object, Object])
], PlaidApplication);
//# sourceMappingURL=PlaidApplication.js.map