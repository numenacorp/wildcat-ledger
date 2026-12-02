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
exports.PlaidItemService = void 0;
const common_1 = require("@nestjs/common");
const PlaidItem_1 = require("../models/PlaidItem");
const plaid_1 = require("plaid");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const SystemPlaidItem_1 = require("../models/SystemPlaidItem");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let PlaidItemService = class PlaidItemService {
    constructor(eventEmitter, tenancyContext, systemPlaidItemModel, plaidItemModel, plaidClient) {
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
        this.systemPlaidItemModel = systemPlaidItemModel;
        this.plaidItemModel = plaidItemModel;
        this.plaidClient = plaidClient;
    }
    async item(itemDTO) {
        const { publicToken, institutionId } = itemDTO;
        const tenant = await this.tenancyContext.getTenant();
        const tenantId = tenant.id;
        const response = await this.plaidClient.itemPublicTokenExchange({
            public_token: publicToken,
        });
        const plaidAccessToken = response.data.access_token;
        const plaidItemId = response.data.item_id;
        const _plaidItem = await this.plaidItemModel().query().insertAndFetch({
            tenantId,
            plaidAccessToken,
            plaidItemId,
            plaidInstitutionId: institutionId,
        });
        await this.systemPlaidItemModel.query().insert({ tenantId, plaidItemId });
        await this.eventEmitter.emitAsync(events_1.events.plaid.onItemCreated, {
            plaidAccessToken,
            plaidItemId,
            plaidInstitutionId: institutionId,
        });
    }
};
exports.PlaidItemService = PlaidItemService;
exports.PlaidItemService = PlaidItemService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SystemPlaidItem_1.SystemPlaidItem.name)),
    __param(3, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __param(4, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Object, Function, plaid_1.PlaidApi])
], PlaidItemService);
//# sourceMappingURL=PlaidItem.js.map