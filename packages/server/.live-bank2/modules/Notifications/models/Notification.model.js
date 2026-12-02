"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class Notification extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'notifications';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isRead'];
    }
    get isRead() {
        return this.readAt !== null && this.readAt !== undefined;
    }
    static get modifiers() {
        return {
            forUser(query, userId) {
                query.where(function () {
                    this.where('userId', userId).orWhereNull('userId');
                });
            },
            unread(query) {
                query.whereNull('readAt');
            },
            read(query) {
                query.whereNotNull('readAt');
            },
            newestFirst(query) {
                query.orderBy('createdAt', 'desc');
            },
            byCategory(query, category) {
                query.where('category', category);
            },
            byType(query, type) {
                query.where('type', type);
            },
        };
    }
    static get jsonSchema() {
        return {
            type: 'object',
            required: ['title', 'message'],
            properties: {
                id: { type: 'integer' },
                userId: { type: ['integer', 'null'] },
                title: { type: 'string', minLength: 1, maxLength: 255 },
                message: { type: 'string', minLength: 1 },
                type: { type: 'string', enum: ['success', 'info', 'warning', 'error'] },
                category: {
                    type: 'string',
                    enum: ['inventory', 'billing', 'system', 'export', 'report'],
                },
                metadata: { type: ['object', 'null'] },
                readAt: { type: ['string', 'null'], format: 'date-time' },
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' },
            },
        };
    }
}
exports.Notification = Notification;
//# sourceMappingURL=Notification.model.js.map