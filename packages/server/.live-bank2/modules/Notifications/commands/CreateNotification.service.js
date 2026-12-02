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
exports.CreateNotificationService = void 0;
const common_1 = require("@nestjs/common");
const Notification_model_1 = require("../models/Notification.model");
let CreateNotificationService = class CreateNotificationService {
    constructor(notificationModel) {
        this.notificationModel = notificationModel;
    }
    async createNotification(payload) {
        const notification = await this.notificationModel()
            .query()
            .insert({
            userId: payload.userId ?? null,
            title: payload.title,
            message: payload.message,
            type: payload.type ?? 'info',
            category: payload.category ?? 'system',
            metadata: payload.metadata ?? null,
            readAt: null,
        });
        return notification;
    }
    async markAsRead(notificationId, userId) {
        const notification = await this.notificationModel()
            .query()
            .findById(notificationId)
            .modify('forUser', userId);
        if (!notification) {
            return null;
        }
        await this.notificationModel()
            .query()
            .findById(notificationId)
            .patch({ readAt: new Date() });
        return this.notificationModel().query().findById(notificationId);
    }
    async markAllAsRead(userId) {
        const result = await this.notificationModel()
            .query()
            .modify('forUser', userId)
            .modify('unread')
            .patch({ readAt: new Date() });
        return Array.isArray(result) ? result.length : 0;
    }
    async deleteNotification(notificationId, userId) {
        const notification = await this.notificationModel()
            .query()
            .findById(notificationId)
            .modify('forUser', userId);
        if (!notification) {
            return false;
        }
        await this.notificationModel().query().deleteById(notificationId);
        return true;
    }
};
exports.CreateNotificationService = CreateNotificationService;
exports.CreateNotificationService = CreateNotificationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Notification_model_1.Notification.name)),
    __metadata("design:paramtypes", [Function])
], CreateNotificationService);
//# sourceMappingURL=CreateNotification.service.js.map