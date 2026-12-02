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
exports.ItemsApplicationService = void 0;
const CreateItem_service_1 = require("./CreateItem.service");
const DeleteItem_service_1 = require("./DeleteItem.service");
const EditItem_service_1 = require("./EditItem.service");
const InactivateItem_service_1 = require("./InactivateItem.service");
const ActivateItem_service_1 = require("./ActivateItem.service");
const GetItem_service_1 = require("./GetItem.service");
const ItemTransactions_service_1 = require("./ItemTransactions.service");
const common_1 = require("@nestjs/common");
const GetItems_service_1 = require("./GetItems.service");
const BulkDeleteItems_service_1 = require("./BulkDeleteItems.service");
const ValidateBulkDeleteItems_service_1 = require("./ValidateBulkDeleteItems.service");
let ItemsApplicationService = class ItemsApplicationService {
    constructor(createItemService, editItemService, deleteItemService, activateItemService, inactivateItemService, getItemService, getItemsService, itemTransactionsService, bulkDeleteItemsService, validateBulkDeleteItemsService) {
        this.createItemService = createItemService;
        this.editItemService = editItemService;
        this.deleteItemService = deleteItemService;
        this.activateItemService = activateItemService;
        this.inactivateItemService = inactivateItemService;
        this.getItemService = getItemService;
        this.getItemsService = getItemsService;
        this.itemTransactionsService = itemTransactionsService;
        this.bulkDeleteItemsService = bulkDeleteItemsService;
        this.validateBulkDeleteItemsService = validateBulkDeleteItemsService;
    }
    async createItem(createItemDto, _trx) {
        return this.createItemService.createItem(createItemDto);
    }
    async editItem(itemId, editItemDto, trx) {
        return this.editItemService.editItem(itemId, editItemDto, trx);
    }
    async deleteItem(itemId) {
        return this.deleteItemService.deleteItem(itemId);
    }
    async activateItem(itemId) {
        return this.activateItemService.activateItem(itemId);
    }
    async inactivateItem(itemId) {
        return this.inactivateItemService.inactivateItem(itemId);
    }
    async getItem(itemId) {
        return this.getItemService.getItem(itemId);
    }
    async getItems(filterDTO) {
        return this.getItemsService.getItems(filterDTO);
    }
    async getItemInvoicesTransactions(itemId) {
        return this.itemTransactionsService.getItemInvoicesTransactions(itemId);
    }
    async getItemBillTransactions(itemId) {
        return this.itemTransactionsService.getItemBillTransactions(itemId);
    }
    async getItemEstimatesTransactions(itemId) {
        return this.itemTransactionsService.getItemEstimateTransactions(itemId);
    }
    async getItemReceiptsTransactions(itemId) {
        return this.itemTransactionsService.getItemReceiptTransactions(itemId);
    }
    async validateBulkDeleteItems(itemIds) {
        return this.validateBulkDeleteItemsService.validateBulkDeleteItems(itemIds);
    }
    async bulkDeleteItems(itemIds, options) {
        return this.bulkDeleteItemsService.bulkDeleteItems(itemIds, options);
    }
};
exports.ItemsApplicationService = ItemsApplicationService;
exports.ItemsApplicationService = ItemsApplicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateItem_service_1.CreateItemService,
        EditItem_service_1.EditItemService,
        DeleteItem_service_1.DeleteItemService,
        ActivateItem_service_1.ActivateItemService,
        InactivateItem_service_1.InactivateItem,
        GetItem_service_1.GetItemService,
        GetItems_service_1.GetItemsService,
        ItemTransactions_service_1.ItemTransactionsService,
        BulkDeleteItems_service_1.BulkDeleteItemsService,
        ValidateBulkDeleteItems_service_1.ValidateBulkDeleteItemsService])
], ItemsApplicationService);
//# sourceMappingURL=ItemsApplication.service.js.map