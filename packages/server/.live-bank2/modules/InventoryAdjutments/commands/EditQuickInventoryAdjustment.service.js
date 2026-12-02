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
exports.EditQuickInventoryAdjustmentService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const composeAsync = require("async/compose");
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Item_1 = require("../../Items/models/Item");
const Account_model_1 = require("../../Accounts/models/Account.model");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const WarehouseTransactionDTOTransform_1 = require("../../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const format_date_fields_1 = require("../../../utils/format-date-fields");
const InventoryAdjustment_1 = require("../models/InventoryAdjustment");
const InventoryAdjustments_constants_1 = require("../constants/InventoryAdjustments.constants");
let EditQuickInventoryAdjustmentService = class EditQuickInventoryAdjustmentService {
    constructor(inventoryAdjustmentModel, itemModel, accountModel, eventEmitter, uow, warehouseDTOTransform, branchDTOTransform) {
        this.inventoryAdjustmentModel = inventoryAdjustmentModel;
        this.itemModel = itemModel;
        this.accountModel = accountModel;
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.warehouseDTOTransform = warehouseDTOTransform;
        this.branchDTOTransform = branchDTOTransform;
    }
    async transformQuickAdjToModel(adjustmentDTO, oldInventoryAdjustment) {
        const entries = [
            {
                index: 1,
                itemId: adjustmentDTO.itemId,
                ...('increment' === adjustmentDTO.type
                    ? {
                        quantity: adjustmentDTO.quantity,
                        cost: adjustmentDTO.cost,
                    }
                    : {}),
                ...('decrement' === adjustmentDTO.type
                    ? {
                        quantity: adjustmentDTO.quantity,
                    }
                    : {}),
            },
        ];
        const initialDTO = {
            ...(0, format_date_fields_1.formatDateFields)((0, lodash_1.omit)(adjustmentDTO, ['quantity', 'cost', 'itemId', 'publish']), ['date']),
            publishedAt: oldInventoryAdjustment.isPublished
                ? oldInventoryAdjustment.publishedAt
                : adjustmentDTO.publish
                    ? moment().toMySqlDateTime()
                    : null,
            entries,
        };
        return composeAsync((this.warehouseDTOTransform.transformDTO), (this.branchDTOTransform.transformDTO))(initialDTO);
    }
    async editQuickAdjustment(inventoryAdjustmentId, quickAdjustmentDTO) {
        const item = await this.itemModel()
            .query()
            .findById(quickAdjustmentDTO.itemId)
            .throwIfNotFound();
        this.validateItemInventoryType(item);
        return this.uow.withTransaction(async (trx) => {
            const oldInventoryAdjustment = await this.inventoryAdjustmentModel()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .forUpdate()
                .withGraphFetched('entries')
                .throwIfNotFound();
            await this.accountModel()
                .query(trx)
                .findById(quickAdjustmentDTO.adjustmentAccountId)
                .throwIfNotFound();
            const invAdjustmentObject = await this.transformQuickAdjToModel(quickAdjustmentDTO, oldInventoryAdjustment);
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onEditing, {
                oldInventoryAdjustment,
                quickAdjustmentDTO,
                trx,
            });
            await this.inventoryAdjustmentModel()
                .query(trx)
                .upsertGraphAndFetch({
                id: inventoryAdjustmentId,
                ...invAdjustmentObject,
            });
            const inventoryAdjustment = await this.inventoryAdjustmentModel()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .withGraphFetched('entries');
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onEdited, {
                inventoryAdjustment,
                inventoryAdjustmentId,
                oldInventoryAdjustment,
                quickAdjustmentDTO,
                trx,
            });
            return inventoryAdjustment;
        });
    }
    validateItemInventoryType(item) {
        if (item.type !== 'inventory') {
            throw new ServiceError_1.ServiceError(InventoryAdjustments_constants_1.ERRORS.ITEM_SHOULD_BE_INVENTORY_TYPE);
        }
    }
};
exports.EditQuickInventoryAdjustmentService = EditQuickInventoryAdjustmentService;
exports.EditQuickInventoryAdjustmentService = EditQuickInventoryAdjustmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __param(1, (0, common_1.Inject)(Item_1.Item.name)),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Function, Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer])
], EditQuickInventoryAdjustmentService);
//# sourceMappingURL=EditQuickInventoryAdjustment.service.js.map