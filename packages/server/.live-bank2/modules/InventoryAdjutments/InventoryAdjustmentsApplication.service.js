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
exports.InventoryAdjustmentsApplicationService = void 0;
const common_1 = require("@nestjs/common");
const DeleteInventoryAdjustment_service_1 = require("./commands/DeleteInventoryAdjustment.service");
const PublishInventoryAdjustment_service_1 = require("./commands/PublishInventoryAdjustment.service");
const CreateQuickInventoryAdjustment_service_1 = require("./commands/CreateQuickInventoryAdjustment.service");
const EditQuickInventoryAdjustment_service_1 = require("./commands/EditQuickInventoryAdjustment.service");
const GetInventoryAdjustment_service_1 = require("./queries/GetInventoryAdjustment.service");
const GetInventoryAdjustments_service_1 = require("./queries/GetInventoryAdjustments.service");
let InventoryAdjustmentsApplicationService = class InventoryAdjustmentsApplicationService {
    constructor(createQuickInventoryAdjustmentService, editQuickInventoryAdjustmentService, deleteInventoryAdjustmentService, publishInventoryAdjustmentService, getInventoryAdjustmentService, getInventoryAdjustmentsService) {
        this.createQuickInventoryAdjustmentService = createQuickInventoryAdjustmentService;
        this.editQuickInventoryAdjustmentService = editQuickInventoryAdjustmentService;
        this.deleteInventoryAdjustmentService = deleteInventoryAdjustmentService;
        this.publishInventoryAdjustmentService = publishInventoryAdjustmentService;
        this.getInventoryAdjustmentService = getInventoryAdjustmentService;
        this.getInventoryAdjustmentsService = getInventoryAdjustmentsService;
    }
    async getInventoryAdjustment(inventoryAdjustmentId) {
        return this.getInventoryAdjustmentService.getInventoryAdjustment(inventoryAdjustmentId);
    }
    async createQuickInventoryAdjustment(quickAdjustmentDTO) {
        return this.createQuickInventoryAdjustmentService.createQuickAdjustment(quickAdjustmentDTO);
    }
    async editQuickInventoryAdjustment(inventoryAdjustmentId, quickAdjustmentDTO) {
        return this.editQuickInventoryAdjustmentService.editQuickAdjustment(inventoryAdjustmentId, quickAdjustmentDTO);
    }
    async deleteInventoryAdjustment(inventoryAdjustmentId) {
        return this.deleteInventoryAdjustmentService.deleteInventoryAdjustment(inventoryAdjustmentId);
    }
    async publishInventoryAdjustment(inventoryAdjustmentId) {
        return this.publishInventoryAdjustmentService.publishInventoryAdjustment(inventoryAdjustmentId);
    }
    async getInventoryAdjustments(filterDTO) {
        return this.getInventoryAdjustmentsService.getInventoryAdjustments(filterDTO);
    }
};
exports.InventoryAdjustmentsApplicationService = InventoryAdjustmentsApplicationService;
exports.InventoryAdjustmentsApplicationService = InventoryAdjustmentsApplicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateQuickInventoryAdjustment_service_1.CreateQuickInventoryAdjustmentService,
        EditQuickInventoryAdjustment_service_1.EditQuickInventoryAdjustmentService,
        DeleteInventoryAdjustment_service_1.DeleteInventoryAdjustmentService,
        PublishInventoryAdjustment_service_1.PublishInventoryAdjustmentService,
        GetInventoryAdjustment_service_1.GetInventoryAdjustmentService,
        GetInventoryAdjustments_service_1.GetInventoryAdjustmentsService])
], InventoryAdjustmentsApplicationService);
//# sourceMappingURL=InventoryAdjustmentsApplication.service.js.map