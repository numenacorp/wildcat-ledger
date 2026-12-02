"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Webhooks_controller_1 = require("./Webhooks.controller");
const Webhooks_application_1 = require("./Webhooks.application");
const CreateWebhook_service_1 = require("./commands/CreateWebhook.service");
const EditWebhook_service_1 = require("./commands/EditWebhook.service");
const DeleteWebhook_service_1 = require("./commands/DeleteWebhook.service");
const ToggleWebhookActive_service_1 = require("./commands/ToggleWebhookActive.service");
const GetWebhook_service_1 = require("./queries/GetWebhook.service");
const GetWebhooks_service_1 = require("./queries/GetWebhooks.service");
const GetWebhookDeliveries_service_1 = require("./queries/GetWebhookDeliveries.service");
const WebhookSignature_service_1 = require("./WebhookSignature.service");
const WebhookDeliverer_service_1 = require("./WebhookDeliverer.service");
const WebhookDelivery_processor_1 = require("./processors/WebhookDelivery.processor");
const WebhooksEventSubscriber_1 = require("./subscribers/WebhooksEventSubscriber");
const Webhook_model_1 = require("./models/Webhook.model");
const WebhookDelivery_model_1 = require("./models/WebhookDelivery.model");
const constants_1 = require("./constants");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(Webhook_model_1.Webhook),
    (0, Tenancy_module_1.RegisterTenancyModel)(WebhookDelivery_model_1.WebhookDelivery),
];
let WebhooksModule = class WebhooksModule {
};
exports.WebhooksModule = WebhooksModule;
exports.WebhooksModule = WebhooksModule = __decorate([
    (0, common_1.Module)({
        imports: [
            ...models,
            bullmq_1.BullModule.registerQueue({ name: constants_1.WebhookDeliveryQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: constants_1.WebhookDeliveryQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        controllers: [Webhooks_controller_1.WebhooksController],
        providers: [
            Webhooks_application_1.WebhooksApplication,
            CreateWebhook_service_1.CreateWebhookService,
            EditWebhook_service_1.EditWebhookService,
            DeleteWebhook_service_1.DeleteWebhookService,
            ToggleWebhookActive_service_1.ToggleWebhookActiveService,
            GetWebhook_service_1.GetWebhookService,
            GetWebhooks_service_1.GetWebhooksService,
            GetWebhookDeliveries_service_1.GetWebhookDeliveriesService,
            WebhookSignature_service_1.WebhookSignatureService,
            WebhookDeliverer_service_1.WebhookDelivererService,
            WebhookDelivery_processor_1.WebhookDeliveryProcessor,
            WebhooksEventSubscriber_1.WebhooksEventSubscriber,
        ],
        exports: [...models, WebhookDeliverer_service_1.WebhookDelivererService],
    })
], WebhooksModule);
//# sourceMappingURL=Webhooks.module.js.map