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
exports.DeleteNotificationResponseDto = exports.MarkAllNotificationsAsReadResponseDto = exports.MarkNotificationAsReadResponseDto = exports.UnreadNotificationsCountResponseDto = exports.NotificationsListResponseDto = exports.NotificationResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class NotificationResponseDto {
}
exports.NotificationResponseDto = NotificationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], NotificationResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false, nullable: true }),
    __metadata("design:type", Number)
], NotificationResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Inventory cost calculation completed' }),
    __metadata("design:type", String)
], NotificationResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'The inventory cost for 12 items has been calculated.',
    }),
    __metadata("design:type", String)
], NotificationResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: ['success', 'info', 'warning', 'error'],
        example: 'info',
    }),
    __metadata("design:type", String)
], NotificationResponseDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: ['inventory', 'billing', 'system', 'export', 'report'],
        example: 'inventory',
    }),
    __metadata("design:type", String)
], NotificationResponseDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional notification metadata',
        type: 'object',
        additionalProperties: true,
        example: { itemId: 1 },
        required: false,
        nullable: true,
    }),
    __metadata("design:type", Object)
], NotificationResponseDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Date the notification was read',
        example: '2024-03-20T10:00:00Z',
        nullable: true,
    }),
    __metadata("design:type", Date)
], NotificationResponseDto.prototype, "readAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-03-20T10:00:00Z' }),
    __metadata("design:type", Date)
], NotificationResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-03-20T10:00:00Z' }),
    __metadata("design:type", Date)
], NotificationResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], NotificationResponseDto.prototype, "isRead", void 0);
class NotificationsListResponseDto {
}
exports.NotificationsListResponseDto = NotificationsListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [NotificationResponseDto] }),
    __metadata("design:type", Array)
], NotificationsListResponseDto.prototype, "notifications", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 25 }),
    __metadata("design:type", Number)
], NotificationsListResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3 }),
    __metadata("design:type", Number)
], NotificationsListResponseDto.prototype, "unreadCount", void 0);
class UnreadNotificationsCountResponseDto {
}
exports.UnreadNotificationsCountResponseDto = UnreadNotificationsCountResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3 }),
    __metadata("design:type", Number)
], UnreadNotificationsCountResponseDto.prototype, "count", void 0);
class MarkNotificationAsReadResponseDto {
}
exports.MarkNotificationAsReadResponseDto = MarkNotificationAsReadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: NotificationResponseDto,
        required: false,
        nullable: true,
    }),
    __metadata("design:type", NotificationResponseDto)
], MarkNotificationAsReadResponseDto.prototype, "notification", void 0);
class MarkAllNotificationsAsReadResponseDto {
}
exports.MarkAllNotificationsAsReadResponseDto = MarkAllNotificationsAsReadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3 }),
    __metadata("design:type", Number)
], MarkAllNotificationsAsReadResponseDto.prototype, "markedAsRead", void 0);
class DeleteNotificationResponseDto {
}
exports.DeleteNotificationResponseDto = DeleteNotificationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], DeleteNotificationResponseDto.prototype, "deleted", void 0);
//# sourceMappingURL=NotificationResponse.dto.js.map