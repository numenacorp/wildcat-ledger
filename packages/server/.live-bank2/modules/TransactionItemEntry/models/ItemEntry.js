"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemEntry = void 0;
const Discount_1 = require("../../../common/types/Discount");
const Model_1 = require("../../../models/Model");
const utils_1 = require("../../TaxRates/utils");
const objection_1 = require("objection");
class ItemEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'items_entries';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'amount',
            'taxAmount',
            'subtotalInclusingTax',
            'subtotalExcludingTax',
            'subtotal',
            'discountAmount',
            'total',
        ];
    }
    get total() {
        return this.subtotal - this.discountAmount;
    }
    get totalExcludingTax() {
        return this.subtotalExcludingTax - this.discountAmount;
    }
    get amount() {
        return this.quantity * this.rate;
    }
    get subtotal() {
        return this.subtotalInclusingTax;
    }
    get subtotalInclusingTax() {
        return this.isInclusiveTax ? this.amount : this.amount + this.taxAmount;
    }
    get subtotalExcludingTax() {
        return this.isInclusiveTax ? this.amount - this.taxAmount : this.amount;
    }
    get discountAmount() {
        return this.discountType === Discount_1.DiscountType.Percentage
            ? this.amount * (this.discount / 100)
            : this.discount;
    }
    get tagRateFraction() {
        return this.taxRate / 100;
    }
    get taxAmount() {
        return this.isInclusiveTax
            ? (0, utils_1.getInclusiveTaxAmount)(this.amount, this.taxRate)
            : (0, utils_1.getExlusiveTaxAmount)(this.amount, this.taxRate);
    }
    get unallocatedCostAmount() {
        return Math.max(this.amount - this.allocatedCostAmount, 0);
    }
    static calcAmount(itemEntry) {
        const { discount, discountType, quantity, rate } = itemEntry;
        const total = quantity * rate;
        if (!discount)
            return total;
        return discountType === Discount_1.DiscountType.Amount
            ? total - discount
            : total - total * discount * 0.01;
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        const { Bill } = require('../../Bills/models/Bill');
        const { SaleReceipt } = require('../../SaleReceipts/models/SaleReceipt');
        const { SaleEstimate } = require('../../SaleEstimates/models/SaleEstimate');
        const { TaxRateModel } = require('../../TaxRates/models/TaxRate.model');
        return {
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'items_entries.itemId',
                    to: 'items.id',
                },
            },
            invoice: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'items_entries.referenceId',
                    to: 'sales_invoices.id',
                },
            },
            bill: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Bill,
                join: {
                    from: 'items_entries.referenceId',
                    to: 'bills.id',
                },
            },
            estimate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleEstimate,
                join: {
                    from: 'items_entries.referenceId',
                    to: 'sales_estimates.id',
                },
            },
            receipt: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleReceipt,
                join: {
                    from: 'items_entries.referenceId',
                    to: 'sales_receipts.id',
                },
            },
            tax: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: TaxRateModel,
                join: {
                    from: 'items_entries.taxRateId',
                    to: 'tax_rates.id',
                },
            },
        };
    }
}
exports.ItemEntry = ItemEntry;
//# sourceMappingURL=ItemEntry.js.map