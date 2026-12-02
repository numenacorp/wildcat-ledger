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
exports.ItemApiErrorResponseDto = exports.ItemErrorResponseDto = exports.ItemErrorType = void 0;
const swagger_1 = require("@nestjs/swagger");
var ItemErrorType;
(function (ItemErrorType) {
    ItemErrorType["ItemNameExists"] = "ITEM_NAME_EXISTS";
    ItemErrorType["ItemCategoryNotFound"] = "ITEM_CATEOGRY_NOT_FOUND";
    ItemErrorType["CostAccountNotCogs"] = "COST_ACCOUNT_NOT_COGS";
    ItemErrorType["CostAccountNotFound"] = "COST_ACCOUNT_NOT_FOUMD";
    ItemErrorType["SellAccountNotFound"] = "SELL_ACCOUNT_NOT_FOUND";
    ItemErrorType["SellAccountNotIncome"] = "SELL_ACCOUNT_NOT_INCOME";
    ItemErrorType["InventoryAccountNotFound"] = "INVENTORY_ACCOUNT_NOT_FOUND";
    ItemErrorType["InventoryAccountNotInventory"] = "INVENTORY_ACCOUNT_NOT_INVENTORY";
    ItemErrorType["ItemsHaveAssociatedTransactions"] = "ITEMS_HAVE_ASSOCIATED_TRANSACTIONS";
    ItemErrorType["ItemHasAssociatedTransactions"] = "ITEM_HAS_ASSOCIATED_TRANSACTINS";
    ItemErrorType["ItemHasAssociatedInventoryAdjustment"] = "ITEM_HAS_ASSOCIATED_INVENTORY_ADJUSTMENT";
    ItemErrorType["ItemCannotChangeInventoryType"] = "ITEM_CANNOT_CHANGE_INVENTORY_TYPE";
    ItemErrorType["TypeCannotChangeWithItemHasTransactions"] = "TYPE_CANNOT_CHANGE_WITH_ITEM_HAS_TRANSACTIONS";
    ItemErrorType["InventoryAccountCannotModified"] = "INVENTORY_ACCOUNT_CANNOT_MODIFIED";
    ItemErrorType["PurchaseTaxRateNotFound"] = "PURCHASE_TAX_RATE_NOT_FOUND";
    ItemErrorType["SellTaxRateNotFound"] = "SELL_TAX_RATE_NOT_FOUND";
    ItemErrorType["IncomeAccountRequiredWithSellableItem"] = "INCOME_ACCOUNT_REQUIRED_WITH_SELLABLE_ITEM";
    ItemErrorType["CostAccountRequiredWithPurchasableItem"] = "COST_ACCOUNT_REQUIRED_WITH_PURCHASABLE_ITEM";
    ItemErrorType["NotFound"] = "NOT_FOUND";
    ItemErrorType["ItemsNotFound"] = "ITEMS_NOT_FOUND";
})(ItemErrorType || (exports.ItemErrorType = ItemErrorType = {}));
class ItemErrorResponseDto {
}
exports.ItemErrorResponseDto = ItemErrorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'HTTP status code',
        example: 400,
    }),
    __metadata("design:type", Number)
], ItemErrorResponseDto.prototype, "statusCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Error type identifier',
        enum: ItemErrorType,
        example: ItemErrorType.ItemNameExists,
    }),
    __metadata("design:type", String)
], ItemErrorResponseDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Human-readable error message',
        example: 'The item name is already exist.',
        required: false,
        nullable: true,
    }),
    __metadata("design:type", String)
], ItemErrorResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional error payload data',
        required: false,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ItemErrorResponseDto.prototype, "payload", void 0);
class ItemApiErrorResponseDto {
}
exports.ItemApiErrorResponseDto = ItemApiErrorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of error details',
        type: [ItemErrorResponseDto],
    }),
    __metadata("design:type", Array)
], ItemApiErrorResponseDto.prototype, "errors", void 0);
//# sourceMappingURL=ItemErrorResponse.dto.js.map