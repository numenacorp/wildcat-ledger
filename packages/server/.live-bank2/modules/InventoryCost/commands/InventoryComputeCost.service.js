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
exports.InventoryComputeCostService = void 0;
const bullmq_1 = require("bullmq");
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Item_1 = require("../../Items/models/Item");
const Settings_types_1 = require("../../Settings/Settings.types");
const InventoryCost_types_1 = require("../types/InventoryCost.types");
const InventoryAverageCostMethod_service_1 = require("./InventoryAverageCostMethod.service");
const bullmq_2 = require("@nestjs/bullmq");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
let InventoryComputeCostService = class InventoryComputeCostService {
    constructor(uow, inventoryAverageCostMethod, clsService, redisService, computeItemCostProcessor, itemModel, settingsStore) {
        this.uow = uow;
        this.inventoryAverageCostMethod = inventoryAverageCostMethod;
        this.clsService = clsService;
        this.redisService = redisService;
        this.computeItemCostProcessor = computeItemCostProcessor;
        this.itemModel = itemModel;
        this.settingsStore = settingsStore;
        this.redisClient = this.redisService.getOrThrow();
    }
    async computeItemCost(fromDate, itemId) {
        return this.uow.withTransaction((trx) => {
            return this.computeInventoryItemCost(fromDate, itemId, trx);
        });
    }
    async computeInventoryItemCost(fromDate, itemId, trx) {
        const item = await this.itemModel().query().findById(itemId);
        if (item.type !== 'inventory') {
            throw new Error('You could not compute item cost has no inventory type.');
        }
        return this.inventoryAverageCostMethod.computeItemCost(fromDate, itemId, trx);
    }
    async scheduleComputeItemCost(itemId, startingDate) {
        const debounceKey = `inventory-cost-compute-debounce:${itemId}`;
        const debounceTime = 1000 * 10;
        const jobId = `task-${Date.now()}-${Math.random().toString(36).substring(2)}`;
        const existingJobId = await this.redisClient.get(debounceKey);
        if (existingJobId) {
            const existingJob = await this.computeItemCostProcessor.getJob(existingJobId);
            const state = await existingJob?.getState();
            if (existingJob && ['waiting', 'delayed'].includes(state)) {
                await existingJob.remove();
            }
        }
        const organizationId = this.clsService.get('organizationId');
        const userId = this.clsService.get('userId');
        const _job = await this.computeItemCostProcessor.add(InventoryCost_types_1.ComputeItemCostQueueJob, { itemId, startingDate, jobId, organizationId, userId }, {
            jobId,
            delay: debounceTime,
        });
        await this.redisClient.set(debounceKey, jobId, 'PX', debounceTime);
        return { jobId, message: 'Task added with debounce' };
    }
    async markItemsCostComputeRunning(isRunning = true) {
        const settings = await this.settingsStore();
        settings.set({
            key: 'cost_compute_running',
            group: 'inventory',
            value: isRunning,
        });
        await settings.save();
    }
    async isItemsCostComputeRunning() {
        const settings = await this.settingsStore();
        return (settings.get({
            key: 'cost_compute_running',
            group: 'inventory',
        }) ?? false);
    }
};
exports.InventoryComputeCostService = InventoryComputeCostService;
exports.InventoryComputeCostService = InventoryComputeCostService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, bullmq_2.InjectQueue)(InventoryCost_types_1.ComputeItemCostQueue)),
    __param(5, (0, common_1.Inject)(Item_1.Item.name)),
    __param(6, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        InventoryAverageCostMethod_service_1.InventoryAverageCostMethodService,
        nestjs_cls_1.ClsService,
        nestjs_redis_1.RedisService,
        bullmq_1.Queue, Function, Function])
], InventoryComputeCostService);
//# sourceMappingURL=InventoryComputeCost.service.js.map