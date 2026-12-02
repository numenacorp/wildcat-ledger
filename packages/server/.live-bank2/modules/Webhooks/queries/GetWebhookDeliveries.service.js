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
exports.GetWebhookDeliveriesService = void 0;
const common_1 = require("@nestjs/common");
const WebhookDelivery_model_1 = require("../models/WebhookDelivery.model");
let GetWebhookDeliveriesService = class GetWebhookDeliveriesService {
    constructor(webhookDeliveryModel) {
        this.webhookDeliveryModel = webhookDeliveryModel;
    }
    async getDeliveries(webhookId, page = 1, pageSize = 20) {
        const results = await this.webhookDeliveryModel()
            .query()
            .where('webhook_id', webhookId)
            .orderBy('createdAt', 'desc')
            .page(page - 1, pageSize);
        return {
            data: results.results,
            pagination: {
                total: results.total,
                page,
                pageSize,
            },
        };
    }
};
exports.GetWebhookDeliveriesService = GetWebhookDeliveriesService;
exports.GetWebhookDeliveriesService = GetWebhookDeliveriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(WebhookDelivery_model_1.WebhookDelivery.name)),
    __metadata("design:paramtypes", [Function])
], GetWebhookDeliveriesService);
//# sourceMappingURL=GetWebhookDeliveries.service.js.map