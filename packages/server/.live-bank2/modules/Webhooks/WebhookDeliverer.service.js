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
exports.WebhookDelivererService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const Webhook_model_1 = require("./models/Webhook.model");
const WebhookDelivery_model_1 = require("./models/WebhookDelivery.model");
const constants_1 = require("./constants");
const nestjs_cls_1 = require("nestjs-cls");
let WebhookDelivererService = class WebhookDelivererService {
    constructor(webhookDeliveryQueue, webhookModel, webhookDeliveryModel, clsService) {
        this.webhookDeliveryQueue = webhookDeliveryQueue;
        this.webhookModel = webhookModel;
        this.webhookDeliveryModel = webhookDeliveryModel;
        this.clsService = clsService;
    }
    async enqueueMatchingWebhooks(entity, action, data) {
        const webhooks = await this.webhookModel()
            .query()
            .where('entity', entity)
            .where('is_active', true);
        const matchingWebhooks = webhooks.filter((webhook) => {
            return webhook.events.includes(action);
        });
        if (matchingWebhooks.length === 0) {
            return;
        }
        const eventType = `${entity}.${action}`;
        const payload = { event: eventType, data };
        const organizationId = this.clsService.get('organizationId');
        const userId = this.clsService.get('userId');
        for (const webhook of matchingWebhooks) {
            const delivery = await this.webhookDeliveryModel().query().insert({
                webhookId: webhook.id,
                eventType,
                payload,
                attemptCount: 0,
            });
            await this.webhookDeliveryQueue.add(constants_1.WebhookDeliveryJob, {
                webhookId: webhook.id,
                eventType,
                payload,
                organizationId,
                userId,
                deliveryId: delivery.id,
            });
        }
    }
};
exports.WebhookDelivererService = WebhookDelivererService;
exports.WebhookDelivererService = WebhookDelivererService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_2.InjectQueue)(constants_1.WebhookDeliveryQueue)),
    __param(1, (0, common_1.Inject)(Webhook_model_1.Webhook.name)),
    __param(2, (0, common_1.Inject)(WebhookDelivery_model_1.WebhookDelivery.name)),
    __metadata("design:paramtypes", [bullmq_1.Queue, Function, Function, nestjs_cls_1.ClsService])
], WebhookDelivererService);
//# sourceMappingURL=WebhookDeliverer.service.js.map