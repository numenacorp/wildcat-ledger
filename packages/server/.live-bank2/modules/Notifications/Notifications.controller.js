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
exports.NotificationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const GetNotifications_service_1 = require("./queries/GetNotifications.service");
const CreateNotification_service_1 = require("./commands/CreateNotification.service");
const GetNotificationsQuery_dto_1 = require("./dtos/GetNotificationsQuery.dto");
const NotificationResponse_dto_1 = require("./dtos/NotificationResponse.dto");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Permission_guard_1 = require("../Roles/Permission.guard");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let NotificationsController = class NotificationsController {
    constructor(getNotificationsService, createNotificationService, tenancyContext) {
        this.getNotificationsService = getNotificationsService;
        this.createNotificationService = createNotificationService;
        this.tenancyContext = tenancyContext;
    }
    async getNotifications(query) {
        const user = await this.tenancyContext.getSystemUser();
        const options = {
            limit: query.limit ?? 20,
            offset: query.offset ?? 0,
            unreadOnly: query.unreadOnly ?? false,
            category: query.category,
        };
        return this.getNotificationsService.getNotifications(user.id, options);
    }
    async getUnreadCount() {
        const user = await this.tenancyContext.getSystemUser();
        const count = await this.getNotificationsService.getUnreadCount(user.id);
        return { count };
    }
    async markAsRead(notificationId) {
        const user = await this.tenancyContext.getSystemUser();
        const notification = await this.createNotificationService.markAsRead(notificationId, user.id);
        return { notification };
    }
    async markAllAsRead() {
        const user = await this.tenancyContext.getSystemUser();
        const markedAsRead = await this.createNotificationService.markAllAsRead(user.id);
        return { markedAsRead };
    }
    async deleteNotification(notificationId) {
        const user = await this.tenancyContext.getSystemUser();
        const deleted = await this.createNotificationService.deleteNotification(notificationId, user.id);
        return { deleted };
    }
};
exports.NotificationsController = NotificationsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the list of notifications for the current user.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The notifications list has been successfully retrieved.',
        type: NotificationResponse_dto_1.NotificationsListResponseDto,
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetNotificationsQuery_dto_1.GetNotificationsQueryDto]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "getNotifications", null);
__decorate([
    (0, common_1.Get)('unread-count'),
    (0, swagger_1.ApiOperation)({
        summary: 'Gets the count of unread notifications for the current user.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The unread notifications count has been successfully retrieved.',
        type: NotificationResponse_dto_1.UnreadNotificationsCountResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "getUnreadCount", null);
__decorate([
    (0, common_1.Post)(':id/read'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Marks a notification as read.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        description: 'The notification id',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The notification has been successfully marked as read.',
        type: NotificationResponse_dto_1.MarkNotificationAsReadResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "markAsRead", null);
__decorate([
    (0, common_1.Post)('read-all'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({
        summary: 'Marks all notifications as read for the current user.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'All notifications have been successfully marked as read.',
        type: NotificationResponse_dto_1.MarkAllNotificationsAsReadResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "markAllAsRead", null);
__decorate([
    (0, common_1.Post)(':id/delete'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes a notification.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        description: 'The notification id',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The notification has been successfully deleted.',
        type: NotificationResponse_dto_1.DeleteNotificationResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "deleteNotification", null);
exports.NotificationsController = NotificationsController = __decorate([
    (0, common_1.Controller)('notifications'),
    (0, swagger_1.ApiTags)('Notifications'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [GetNotifications_service_1.GetNotificationsService,
        CreateNotification_service_1.CreateNotificationService,
        TenancyContext_service_1.TenancyContext])
], NotificationsController);
//# sourceMappingURL=Notifications.controller.js.map