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
exports.InventoryAdjustmentsGLEntries = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../../Ledger/LedgerStorage.service");
const InventoryAdjustment_1 = require("../../models/InventoryAdjustment");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const InventoryAdjustmentGL_1 = require("./InventoryAdjustmentGL");
let InventoryAdjustmentsGLEntries = class InventoryAdjustmentsGLEntries {
    constructor(ledgerStorage, tenancyContext, inventoryAdjustment) {
        this.ledgerStorage = ledgerStorage;
        this.tenancyContext = tenancyContext;
        this.inventoryAdjustment = inventoryAdjustment;
        this.writeAdjustmentGLEntries = async (inventoryAdjustmentId, trx) => {
            const adjustment = await this.inventoryAdjustment()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .withGraphFetched('entries.item.inventoryAccount');
            const tenantMeta = await this.tenancyContext.getTenantMetadata();
            const ledger = new InventoryAdjustmentGL_1.InventoryAdjustmentsGL(adjustment)
                .setBaseCurrency(tenantMeta.baseCurrency)
                .getAdjustmentGL();
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertAdjustmentGLEntries = (inventoryAdjustmentId, trx) => {
            return this.ledgerStorage.deleteByReference(inventoryAdjustmentId, 'InventoryAdjustment', trx);
        };
        this.rewriteAdjustmentGLEntries = async (inventoryAdjustmentId, trx) => {
            await this.revertAdjustmentGLEntries(inventoryAdjustmentId, trx);
            await this.writeAdjustmentGLEntries(inventoryAdjustmentId, trx);
        };
    }
};
exports.InventoryAdjustmentsGLEntries = InventoryAdjustmentsGLEntries;
exports.InventoryAdjustmentsGLEntries = InventoryAdjustmentsGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        TenancyContext_service_1.TenancyContext, Function])
], InventoryAdjustmentsGLEntries);
//# sourceMappingURL=InventoryAdjustmentsGLEntries.js.map