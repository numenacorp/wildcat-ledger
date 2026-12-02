"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsModule = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Socket_module_1 = require("../Socket/Socket.module");
const Notification_model_1 = require("./models/Notification.model");
const Notifications_controller_1 = require("./Notifications.controller");
const GetNotifications_service_1 = require("./queries/GetNotifications.service");
const CreateNotification_service_1 = require("./commands/CreateNotification.service");
const InventoryCostNotifications_subscriber_1 = require("./subscribers/InventoryCostNotifications.subscriber");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(Notification_model_1.Notification)];
let NotificationsModule = class NotificationsModule {
};
exports.NotificationsModule = NotificationsModule;
exports.NotificationsModule = NotificationsModule = __decorate([
    (0, common_1.Module)({
        imports: [TenancyDB_module_1.TenancyDatabaseModule, Socket_module_1.SocketModule, ...models],
        controllers: [Notifications_controller_1.NotificationsController],
        providers: [
            GetNotifications_service_1.GetNotificationsService,
            CreateNotification_service_1.CreateNotificationService,
            InventoryCostNotifications_subscriber_1.InventoryCostNotificationsSubscriber,
            TenancyContext_service_1.TenancyContext,
        ],
        exports: [GetNotifications_service_1.GetNotificationsService, CreateNotification_service_1.CreateNotificationService, ...models],
    })
], NotificationsModule);
//# sourceMappingURL=Notifications.module.js.map