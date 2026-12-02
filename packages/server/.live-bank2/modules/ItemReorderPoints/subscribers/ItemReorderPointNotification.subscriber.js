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
var ItemReorderPointNotificationSubscriber_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemReorderPointNotificationSubscriber = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const bullmq_2 = require("bullmq");
const events_1 = require("../../../common/events/events");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const TransactionsHooks_1 = require("../../Tenancy/TenancyDB/TransactionsHooks");
const ItemReorderPoints_constants_1 = require("../ItemReorderPoints.constants");
const ItemReorderPoints_utils_1 = require("../ItemReorderPoints.utils");
let ItemReorderPointNotificationSubscriber = ItemReorderPointNotificationSubscriber_1 = class ItemReorderPointNotificationSubscriber {
    constructor(notificationQueue, tenancyContext) {
        this.notificationQueue = notificationQueue;
        this.tenancyContext = tenancyContext;
        this.logger = new common_1.Logger(ItemReorderPointNotificationSubscriber_1.name);
    }
    async handleInventoryTransactionsCreated({ inventoryTransactions, trx, }) {
        await this.enqueueNotificationCheck(inventoryTransactions, trx);
    }
    async handleInventoryTransactionsDeleted({ oldInventoryTransactions, trx, }) {
        await this.enqueueNotificationCheck(oldInventoryTransactions, trx);
    }
    async enqueueNotificationCheck(transactions, trx) {
        const itemIds = (0, ItemReorderPoints_utils_1.getChangedInventoryItemIds)(transactions);
        if (!itemIds.length) {
            return;
        }
        try {
            const { organizationId, userId } = await this.tenancyContext.getTenantJobPayload();
            (0, TransactionsHooks_1.runAfterTransaction)(trx, async () => {
                try {
                    await this.notificationQueue.add(ItemReorderPoints_constants_1.ItemReorderPointNotificationJob, { itemIds, organizationId, userId }, {
                        removeOnComplete: true,
                        attempts: 3,
                        backoff: { type: 'exponential', delay: 5000 },
                    });
                }
                catch (error) {
                    this.logger.error('Failed to enqueue the item reorder point notification job.', error);
                }
            });
        }
        catch (error) {
            this.logger.error('Failed to prepare the item reorder point notification job.', error);
        }
    }
};
exports.ItemReorderPointNotificationSubscriber = ItemReorderPointNotificationSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ItemReorderPointNotificationSubscriber.prototype, "handleInventoryTransactionsCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ItemReorderPointNotificationSubscriber.prototype, "handleInventoryTransactionsDeleted", null);
exports.ItemReorderPointNotificationSubscriber = ItemReorderPointNotificationSubscriber = ItemReorderPointNotificationSubscriber_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(ItemReorderPoints_constants_1.ItemReorderPointNotificationQueue)),
    __metadata("design:paramtypes", [bullmq_2.Queue,
        TenancyContext_service_1.TenancyContext])
], ItemReorderPointNotificationSubscriber);
//# sourceMappingURL=ItemReorderPointNotification.subscriber.js.map