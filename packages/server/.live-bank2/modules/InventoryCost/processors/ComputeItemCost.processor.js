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
exports.ComputeItemCostProcessor = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const bullmq_2 = require("bullmq");
const nestjs_cls_1 = require("nestjs-cls");
const moment = require("moment");
const InventoryComputeCost_service_1 = require("../commands/InventoryComputeCost.service");
const events_1 = require("../../../common/events/events");
const InventoryCost_types_1 = require("../types/InventoryCost.types");
let ComputeItemCostProcessor = class ComputeItemCostProcessor extends bullmq_1.WorkerHost {
    constructor(inventoryComputeCostService, clsService, eventEmitter) {
        super();
        this.inventoryComputeCostService = inventoryComputeCostService;
        this.clsService = clsService;
        this.eventEmitter = eventEmitter;
    }
    async process(job) {
        const { itemId, startingDate, organizationId, userId } = job.data;
        const startingDateObj = moment(startingDate).toDate();
        console.log(`[info] Compute item cost for item ${itemId} started`, {
            payload: job.data,
            jobId: job.id,
        });
        this.clsService.set('organizationId', organizationId);
        this.clsService.set('userId', userId);
        try {
            await this.inventoryComputeCostService.computeItemCost(startingDateObj, itemId);
            await this.eventEmitter.emitAsync(events_1.events.inventory.onComputeItemCostJobCompleted, { startingDate: startingDateObj, itemId, organizationId, userId });
            console.log(`[info] Compute item cost for item ${itemId} completed successfully`);
        }
        catch (error) {
            console.error(`[error] Error computing item cost for item ${itemId}:`, error);
            console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
            try {
                await this.inventoryComputeCostService.markItemsCostComputeRunning(false);
            }
            catch (markError) {
                console.error('[error] Failed to mark cost compute as not running:', markError);
            }
            throw error;
        }
    }
};
exports.ComputeItemCostProcessor = ComputeItemCostProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], ComputeItemCostProcessor.prototype, "process", null);
exports.ComputeItemCostProcessor = ComputeItemCostProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: InventoryCost_types_1.ComputeItemCostQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [InventoryComputeCost_service_1.InventoryComputeCostService,
        nestjs_cls_1.ClsService,
        event_emitter_1.EventEmitter2])
], ComputeItemCostProcessor);
//# sourceMappingURL=ComputeItemCost.processor.js.map