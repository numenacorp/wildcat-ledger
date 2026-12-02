"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemReorderPointsModule = void 0;
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const Mail_module_1 = require("../Mail/Mail.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const ItemReorderPoints_constants_1 = require("./ItemReorderPoints.constants");
const ItemReorderPointNotification_service_1 = require("./commands/ItemReorderPointNotification.service");
const ItemReorderPointNotification_processor_1 = require("./processors/ItemReorderPointNotification.processor");
const ItemReorderPointNotification_subscriber_1 = require("./subscribers/ItemReorderPointNotification.subscriber");
let ItemReorderPointsModule = class ItemReorderPointsModule {
};
exports.ItemReorderPointsModule = ItemReorderPointsModule;
exports.ItemReorderPointsModule = ItemReorderPointsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Mail_module_1.MailModule,
            bullmq_1.BullModule.registerQueue({ name: ItemReorderPoints_constants_1.ItemReorderPointNotificationQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: ItemReorderPoints_constants_1.ItemReorderPointNotificationQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        providers: [
            ItemReorderPointNotification_service_1.ItemReorderPointNotificationService,
            ItemReorderPointNotification_processor_1.ItemReorderPointNotificationProcessor,
            ItemReorderPointNotification_subscriber_1.ItemReorderPointNotificationSubscriber,
        ],
    })
], ItemReorderPointsModule);
//# sourceMappingURL=ItemReorderPoints.module.js.map