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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateWebhook_service_1 = require("./commands/CreateWebhook.service");
const EditWebhook_service_1 = require("./commands/EditWebhook.service");
const DeleteWebhook_service_1 = require("./commands/DeleteWebhook.service");
const ToggleWebhookActive_service_1 = require("./commands/ToggleWebhookActive.service");
const GetWebhook_service_1 = require("./queries/GetWebhook.service");
const GetWebhooks_service_1 = require("./queries/GetWebhooks.service");
const GetWebhookDeliveries_service_1 = require("./queries/GetWebhookDeliveries.service");
let WebhooksApplication = class WebhooksApplication {
    constructor(createWebhookService, editWebhookService, deleteWebhookService, toggleWebhookActiveService, getWebhookService, getWebhooksService, getWebhookDeliveriesService) {
        this.createWebhookService = createWebhookService;
        this.editWebhookService = editWebhookService;
        this.deleteWebhookService = deleteWebhookService;
        this.toggleWebhookActiveService = toggleWebhookActiveService;
        this.getWebhookService = getWebhookService;
        this.getWebhooksService = getWebhooksService;
        this.getWebhookDeliveriesService = getWebhookDeliveriesService;
    }
    createWebhook(dto) {
        return this.createWebhookService.createWebhook(dto);
    }
    editWebhook(webhookId, dto) {
        return this.editWebhookService.editWebhook(webhookId, dto);
    }
    deleteWebhook(webhookId) {
        return this.deleteWebhookService.deleteWebhook(webhookId);
    }
    toggleWebhookActive(webhookId) {
        return this.toggleWebhookActiveService.toggleWebhookActive(webhookId);
    }
    getWebhook(webhookId) {
        return this.getWebhookService.getWebhook(webhookId);
    }
    getWebhooks(filterBy, page, pageSize) {
        return this.getWebhooksService.getWebhooks(filterBy, page, pageSize);
    }
    getWebhookDeliveries(webhookId, page, pageSize) {
        return this.getWebhookDeliveriesService.getDeliveries(webhookId, page, pageSize);
    }
};
exports.WebhooksApplication = WebhooksApplication;
exports.WebhooksApplication = WebhooksApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateWebhook_service_1.CreateWebhookService,
        EditWebhook_service_1.EditWebhookService,
        DeleteWebhook_service_1.DeleteWebhookService,
        ToggleWebhookActive_service_1.ToggleWebhookActiveService,
        GetWebhook_service_1.GetWebhookService,
        GetWebhooks_service_1.GetWebhooksService,
        GetWebhookDeliveries_service_1.GetWebhookDeliveriesService])
], WebhooksApplication);
//# sourceMappingURL=Webhooks.application.js.map