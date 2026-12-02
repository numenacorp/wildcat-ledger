"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Warehouse = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class Warehouse extends Model_1.BaseModel {
    static get tableName() {
        return 'warehouses';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get modifiers() {
        return {
            isPrimary(query) {
                query.where('primary', true);
            },
        };
    }
    static get relationMappings() {
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        const { SaleEstimate } = require('../../SaleEstimates/models/SaleEstimate');
        const { SaleReceipt } = require('../../SaleReceipts/models/SaleReceipt');
        const { Bill } = require('../../Bills/models/Bill');
        const { VendorCredit } = require('../../VendorCredit/models/VendorCredit');
        const { CreditNote } = require('../../CreditNotes/models/CreditNote');
        const { InventoryTransaction, } = require('../../InventoryCost/models/InventoryTransaction');
        const { WarehouseTransfer, } = require('../../WarehousesTransfers/models/WarehouseTransfer');
        const { InventoryAdjustment, } = require('../../InventoryAdjutments/models/InventoryAdjustment');
        return {
            invoices: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'warehouses.id',
                    to: 'sales_invoices.warehouseId',
                },
            },
            estimates: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleEstimate,
                join: {
                    from: 'warehouses.id',
                    to: 'sales_estimates.warehouseId',
                },
            },
            receipts: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleReceipt,
                join: {
                    from: 'warehouses.id',
                    to: 'sales_receipts.warehouseId',
                },
            },
            bills: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Bill,
                join: {
                    from: 'warehouses.id',
                    to: 'bills.warehouseId',
                },
            },
            creditNotes: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: CreditNote,
                join: {
                    from: 'warehouses.id',
                    to: 'credit_notes.warehouseId',
                },
            },
            vendorCredit: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: VendorCredit,
                join: {
                    from: 'warehouses.id',
                    to: 'vendor_credits.warehouseId',
                },
            },
            inventoryTransactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: InventoryTransaction,
                join: {
                    from: 'warehouses.id',
                    to: 'inventory_transactions.warehouseId',
                },
            },
            warehouseTransferTo: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: WarehouseTransfer,
                join: {
                    from: 'warehouses.id',
                    to: 'warehouses_transfers.toWarehouseId',
                },
            },
            warehouseTransferFrom: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: WarehouseTransfer,
                join: {
                    from: 'warehouses.id',
                    to: 'warehouses_transfers.fromWarehouseId',
                },
            },
            inventoryAdjustment: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: InventoryAdjustment,
                join: {
                    from: 'warehouses.id',
                    to: 'inventory_adjustments.warehouseId',
                },
            },
        };
    }
}
exports.Warehouse = Warehouse;
//# sourceMappingURL=Warehouse.model.js.map