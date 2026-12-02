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
exports.WebhookDeliveryProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const axios_1 = require("axios");
const constants_1 = require("../constants");
const WebhookSignature_service_1 = require("../WebhookSignature.service");
const Webhook_model_1 = require("../models/Webhook.model");
const WebhookDelivery_model_1 = require("../models/WebhookDelivery.model");
let WebhookDeliveryProcessor = class WebhookDeliveryProcessor extends bullmq_1.WorkerHost {
    constructor(webhookSignatureService, webhookModel, webhookDeliveryModel, clsService) {
        super();
        this.webhookSignatureService = webhookSignatureService;
        this.webhookModel = webhookModel;
        this.webhookDeliveryModel = webhookDeliveryModel;
        this.clsService = clsService;
    }
    async process(job) {
        const { webhookId, payload, organizationId, deliveryId } = job.data;
        this.clsService.set('organizationId', organizationId);
        const webhook = await this.webhookModel().query().findById(webhookId);
        if (!webhook || !webhook.isActive) {
            return;
        }
        const body = JSON.stringify(payload);
        const headers = {
            'Content-Type': 'application/json',
        };
        if (webhook.secret) {
            headers['X-Webhook-Signature'] =
                this.webhookSignatureService.generateSignature(body, webhook.secret);
        }
        if (webhook.headers) {
            for (const h of webhook.headers) {
                headers[h.param_name] = h.param_value;
            }
        }
        let responseStatus = null;
        let responseBody = null;
        let errorMessage = null;
        let deliveredAt = null;
        try {
            const response = await axios_1.default.request({
                url: webhook.url,
                method: webhook.method,
                headers,
                data: body,
                timeout: 30000,
                maxBodyLength: Infinity,
                maxContentLength: Infinity,
            });
            responseStatus = response.status;
            responseBody =
                typeof response.data === 'string'
                    ? response.data
                    : JSON.stringify(response.data);
            deliveredAt = new Date();
        }
        catch (error) {
            const axiosError = error;
            if (axiosError.response) {
                responseStatus = axiosError.response.status;
                responseBody =
                    typeof axiosError.response.data === 'string'
                        ? axiosError.response.data
                        : JSON.stringify(axiosError.response.data);
            }
            errorMessage = axiosError.message;
            throw error;
        }
        finally {
            await this.webhookDeliveryModel()
                .query()
                .findById(deliveryId)
                .patch({
                responseStatus,
                responseBody,
                attemptCount: job.attemptsMade + 1,
                errorMessage,
                deliveredAt,
            });
        }
    }
};
exports.WebhookDeliveryProcessor = WebhookDeliveryProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], WebhookDeliveryProcessor.prototype, "process", null);
exports.WebhookDeliveryProcessor = WebhookDeliveryProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: constants_1.WebhookDeliveryQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __param(1, (0, common_1.Inject)(Webhook_model_1.Webhook.name)),
    __param(2, (0, common_1.Inject)(WebhookDelivery_model_1.WebhookDelivery.name)),
    __metadata("design:paramtypes", [WebhookSignature_service_1.WebhookSignatureService, Function, Function, nestjs_cls_1.ClsService])
], WebhookDeliveryProcessor);
//# sourceMappingURL=WebhookDelivery.processor.js.map