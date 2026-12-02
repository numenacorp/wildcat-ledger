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
exports.InventoryValuationSheetService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../../common/events/events");
const InventoryValuationSheetMeta_1 = require("./InventoryValuationSheetMeta");
const _constants_1 = require("./_constants");
const InventoryValuationSheetRepository_1 = require("./InventoryValuationSheetRepository");
const InventoryValuationSheet_1 = require("./InventoryValuationSheet");
let InventoryValuationSheetService = class InventoryValuationSheetService {
    constructor(inventoryValuationMeta, eventPublisher, inventoryValuationSheetRepository) {
        this.inventoryValuationMeta = inventoryValuationMeta;
        this.eventPublisher = eventPublisher;
        this.inventoryValuationSheetRepository = inventoryValuationSheetRepository;
    }
    async inventoryValuationSheet(query) {
        const filter = {
            ...(0, _constants_1.getInventoryValuationDefaultQuery)(),
            ...query,
        };
        this.inventoryValuationSheetRepository.setFilter(filter);
        await this.inventoryValuationSheetRepository.asyncInit();
        const meta = await this.inventoryValuationMeta.meta(filter);
        const inventoryValuationInstance = new InventoryValuationSheet_1.InventoryValuationSheet(filter, this.inventoryValuationSheetRepository, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        const inventoryValuationData = inventoryValuationInstance.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onInventoryValuationViewed, { query });
        return {
            data: inventoryValuationData,
            query: filter,
            meta,
        };
    }
};
exports.InventoryValuationSheetService = InventoryValuationSheetService;
exports.InventoryValuationSheetService = InventoryValuationSheetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryValuationSheetMeta_1.InventoryValuationMetaInjectable,
        event_emitter_1.EventEmitter2,
        InventoryValuationSheetRepository_1.InventoryValuationSheetRepository])
], InventoryValuationSheetService);
//# sourceMappingURL=InventoryValuationSheetService.js.map