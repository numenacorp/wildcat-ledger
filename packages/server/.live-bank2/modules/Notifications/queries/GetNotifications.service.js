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
exports.GetNotificationsService = void 0;
const common_1 = require("@nestjs/common");
const Notification_model_1 = require("../models/Notification.model");
let GetNotificationsService = class GetNotificationsService {
    constructor(notificationModel) {
        this.notificationModel = notificationModel;
    }
    async getNotifications(userId, options = {}) {
        const { limit = 20, offset = 0, unreadOnly = false, category } = options;
        let query = this.notificationModel()
            .query()
            .modify('forUser', userId)
            .modify('newestFirst');
        if (category) {
            query = query.modify('byCategory', category);
        }
        if (unreadOnly) {
            query = query.modify('unread');
        }
        const countQuery = this.notificationModel()
            .query()
            .modify('forUser', userId)
            .modify(unreadOnly ? 'unread' : 'newestFirst');
        if (category && !unreadOnly) {
            countQuery.modify('byCategory', category);
        }
        const [notifications, totalResult, unreadCountResult] = await Promise.all([
            query.limit(limit).offset(offset),
            countQuery.resultSize(),
            this.getUnreadCount(userId),
        ]);
        return {
            notifications,
            total: unreadOnly ? notifications.length : totalResult,
            unreadCount: unreadCountResult,
        };
    }
    async getUnreadCount(userId) {
        return this.notificationModel()
            .query()
            .modify('forUser', userId)
            .modify('unread')
            .resultSize();
    }
};
exports.GetNotificationsService = GetNotificationsService;
exports.GetNotificationsService = GetNotificationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Notification_model_1.Notification.name)),
    __metadata("design:paramtypes", [Function])
], GetNotificationsService);
//# sourceMappingURL=GetNotifications.service.js.map