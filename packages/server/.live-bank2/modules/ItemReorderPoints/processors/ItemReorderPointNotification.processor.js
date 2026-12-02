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
exports.ItemReorderPointNotificationProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const bullmq_2 = require("bullmq");
const nestjs_cls_1 = require("nestjs-cls");
const ItemReorderPoints_constants_1 = require("../ItemReorderPoints.constants");
const ItemReorderPointNotification_service_1 = require("../commands/ItemReorderPointNotification.service");
let ItemReorderPointNotificationProcessor = class ItemReorderPointNotificationProcessor extends bullmq_1.WorkerHost {
    constructor(itemReorderPointNotification, clsService) {
        super();
        this.itemReorderPointNotification = itemReorderPointNotification;
        this.clsService = clsService;
    }
    async process(job) {
        const { itemIds, organizationId, userId } = job.data;
        this.clsService.set('organizationId', organizationId);
        this.clsService.set('userId', userId);
        await this.itemReorderPointNotification.processItems(itemIds);
    }
};
exports.ItemReorderPointNotificationProcessor = ItemReorderPointNotificationProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], ItemReorderPointNotificationProcessor.prototype, "process", null);
exports.ItemReorderPointNotificationProcessor = ItemReorderPointNotificationProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: ItemReorderPoints_constants_1.ItemReorderPointNotificationQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [ItemReorderPointNotification_service_1.ItemReorderPointNotificationService,
        nestjs_cls_1.ClsService])
], ItemReorderPointNotificationProcessor);
//# sourceMappingURL=ItemReorderPointNotification.processor.js.map