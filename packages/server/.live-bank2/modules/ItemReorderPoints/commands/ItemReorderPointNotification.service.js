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
exports.ItemReorderPointNotificationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const class_validator_1 = require("class-validator");
const lodash_1 = require("lodash");
const path = require("path");
const Item_1 = require("../../Items/models/Item");
const Mail_1 = require("../../Mail/Mail");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const Settings_types_1 = require("../../Settings/Settings.types");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ItemReorderPoints_constants_1 = require("../ItemReorderPoints.constants");
const ItemReorderPoints_utils_1 = require("../ItemReorderPoints.utils");
const ITEMS_CHUNK_SIZE = 100;
let ItemReorderPointNotificationService = class ItemReorderPointNotificationService {
    constructor(itemModel, settingsStore, tenancyContext, mailTransporter, configService) {
        this.itemModel = itemModel;
        this.settingsStore = settingsStore;
        this.tenancyContext = tenancyContext;
        this.mailTransporter = mailTransporter;
        this.configService = configService;
    }
    async processItems(itemIds) {
        if (!Array.isArray(itemIds)) {
            return;
        }
        const uniqueItemIds = [
            ...new Set(itemIds
                .map((itemId) => Number(itemId))
                .filter((itemId) => Number.isFinite(itemId))),
        ];
        if (!uniqueItemIds.length) {
            return;
        }
        const settings = await this.settingsStore();
        const notificationsEnabled = Boolean(settings.get({ group: 'items', key: ItemReorderPoints_constants_1.REORDER_POINT_NOTIFICATIONS_SETTING }, false));
        const notificationEmail = settings.get({ group: 'items', key: ItemReorderPoints_constants_1.REORDER_POINT_NOTIFICATION_EMAIL_SETTING }, '');
        const canSendEmail = notificationsEnabled &&
            typeof notificationEmail === 'string' &&
            (0, class_validator_1.isEmail)(notificationEmail);
        for (const itemIdsChunk of (0, lodash_1.chunk)(uniqueItemIds, ITEMS_CHUNK_SIZE)) {
            const items = await this.itemModel().query().findByIds(itemIdsChunk);
            for (const item of items) {
                await this.processItem(item, canSendEmail, notificationEmail);
            }
        }
    }
    async processItem(item, canSendEmail, notificationEmail) {
        if (!item) {
            return;
        }
        if (item.type !== 'inventory') {
            await this.resetNotificationState(item.id);
            return;
        }
        const reorderPoint = (0, ItemReorderPoints_utils_1.normalizeReorderPointValue)(item.reorderPoint);
        const quantityOnHand = (0, ItemReorderPoints_utils_1.normalizeReorderPointValue)(item.quantityOnHand) ?? 0;
        if (reorderPoint === null || quantityOnHand > reorderPoint) {
            await this.resetNotificationState(item.id);
            return;
        }
        if (!item.active || !canSendEmail) {
            return;
        }
        const claimed = await this.claimNotification(item.id, reorderPoint);
        if (!claimed) {
            return;
        }
        try {
            const currentItem = await this.itemModel().query().findById(item.id);
            if (!currentItem ||
                !currentItem.active ||
                currentItem.type !== 'inventory') {
                await this.resetNotificationState(item.id);
                return;
            }
            const currentQuantity = (0, ItemReorderPoints_utils_1.normalizeReorderPointValue)(currentItem.quantityOnHand) ?? 0;
            if (currentQuantity > reorderPoint) {
                await this.resetNotificationState(item.id);
                return;
            }
            await this.sendNotification(currentItem, notificationEmail);
        }
        catch (error) {
            await this.resetNotificationState(item.id);
            throw error;
        }
    }
    async claimNotification(itemId, reorderPoint) {
        const affectedRows = await this.itemModel()
            .query()
            .where({ id: itemId, type: 'inventory', active: true })
            .where('quantityOnHand', '<=', reorderPoint)
            .where('reorderPointNotified', false)
            .patch({ reorderPointNotified: true });
        return affectedRows > 0;
    }
    async resetNotificationState(itemId) {
        await this.itemModel()
            .query()
            .where({ id: itemId })
            .where('reorderPointNotified', true)
            .patch({ reorderPointNotified: false });
    }
    async sendNotification(item, recipient) {
        const tenant = await this.tenancyContext.getTenant(true);
        const baseUrl = this.configService.get('app.baseUrl') || '';
        const quantityOnHand = (0, ItemReorderPoints_utils_1.normalizeReorderPointValue)(item.quantityOnHand) ?? 0;
        const reorderPoint = (0, ItemReorderPoints_utils_1.normalizeReorderPointValue)(item.reorderPoint) ?? 0;
        const itemUrl = `${baseUrl}/items/${item.id}/edit`;
        const logoPath = path.join(global.__images_dirname || '', '/bigcapital.png');
        const mail = new Mail_1.Mail()
            .setSubject(`Low stock alert: ${item.name}`)
            .setView('mail/ItemReorderPoint.html')
            .setTo(recipient)
            .setAttachments([
            {
                filename: 'bigcapital.png',
                path: logoPath,
                cid: 'bigcapital_logo',
            },
        ])
            .setData({
            companyName: tenant?.metadata?.name ?? '',
            itemName: item.name ?? '',
            itemCode: item.code ?? '',
            quantityOnHand: this.formatQuantity(quantityOnHand),
            reorderPoint: this.formatQuantity(reorderPoint),
            itemUrl,
            root: logoPath,
        });
        await this.mailTransporter.send(mail);
    }
    formatQuantity(value) {
        return String(Number(value.toFixed(3)));
    }
};
exports.ItemReorderPointNotificationService = ItemReorderPointNotificationService;
exports.ItemReorderPointNotificationService = ItemReorderPointNotificationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __param(1, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function, Function, TenancyContext_service_1.TenancyContext,
        MailTransporter_service_1.MailTransporter,
        config_1.ConfigService])
], ItemReorderPointNotificationService);
//# sourceMappingURL=ItemReorderPointNotification.service.js.map