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
exports.WarehouseTransferApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateWarehouseTransfer_1 = require("./commands/CreateWarehouseTransfer");
const DeleteWarehouseTransfer_1 = require("./commands/DeleteWarehouseTransfer");
const EditWarehouseTransfer_1 = require("./commands/EditWarehouseTransfer");
const GetWarehouseTransfer_1 = require("./queries/GetWarehouseTransfer");
const GetWarehouseTransfers_1 = require("./queries/GetWarehouseTransfers");
const InitiateWarehouseTransfer_1 = require("./commands/InitiateWarehouseTransfer");
const TransferredWarehouseTransfer_1 = require("./commands/TransferredWarehouseTransfer");
const BulkDeleteWarehouseTransfers_service_1 = require("./BulkDeleteWarehouseTransfers.service");
const ValidateBulkDeleteWarehouseTransfers_service_1 = require("./ValidateBulkDeleteWarehouseTransfers.service");
let WarehouseTransferApplication = class WarehouseTransferApplication {
    constructor(createWarehouseTransferService, editWarehouseTransferService, deleteWarehouseTransferService, getWarehouseTransferService, getWarehousesTransfersService, initiateWarehouseTransferService, transferredWarehouseTransferService, bulkDeleteWarehouseTransfersService, validateBulkDeleteWarehouseTransfersService) {
        this.createWarehouseTransferService = createWarehouseTransferService;
        this.editWarehouseTransferService = editWarehouseTransferService;
        this.deleteWarehouseTransferService = deleteWarehouseTransferService;
        this.getWarehouseTransferService = getWarehouseTransferService;
        this.getWarehousesTransfersService = getWarehousesTransfersService;
        this.initiateWarehouseTransferService = initiateWarehouseTransferService;
        this.transferredWarehouseTransferService = transferredWarehouseTransferService;
        this.bulkDeleteWarehouseTransfersService = bulkDeleteWarehouseTransfersService;
        this.validateBulkDeleteWarehouseTransfersService = validateBulkDeleteWarehouseTransfersService;
        this.createWarehouseTransfer = (createWarehouseTransferDTO) => {
            return this.createWarehouseTransferService.createWarehouseTransfer(createWarehouseTransferDTO);
        };
        this.editWarehouseTransfer = (warehouseTransferId, editWarehouseTransferDTO) => {
            return this.editWarehouseTransferService.editWarehouseTransfer(warehouseTransferId, editWarehouseTransferDTO);
        };
        this.deleteWarehouseTransfer = (warehouseTransferId) => {
            return this.deleteWarehouseTransferService.deleteWarehouseTransfer(warehouseTransferId);
        };
        this.bulkDeleteWarehouseTransfers = (warehouseTransferIds, options) => {
            return this.bulkDeleteWarehouseTransfersService.bulkDeleteWarehouseTransfers(warehouseTransferIds, options);
        };
        this.validateBulkDeleteWarehouseTransfers = (warehouseTransferIds) => {
            return this.validateBulkDeleteWarehouseTransfersService.validateBulkDeleteWarehouseTransfers(warehouseTransferIds);
        };
        this.getWarehouseTransfer = (warehouseTransferId) => {
            return this.getWarehouseTransferService.getWarehouseTransfer(warehouseTransferId);
        };
        this.getWarehousesTransfers = (filterDTO) => {
            return this.getWarehousesTransfersService.getWarehouseTransfers(filterDTO);
        };
        this.transferredWarehouseTransfer = (warehouseTransferId) => {
            return this.transferredWarehouseTransferService.transferredWarehouseTransfer(warehouseTransferId);
        };
        this.initiateWarehouseTransfer = (warehouseTransferId) => {
            return this.initiateWarehouseTransferService.initiateWarehouseTransfer(warehouseTransferId);
        };
    }
};
exports.WarehouseTransferApplication = WarehouseTransferApplication;
exports.WarehouseTransferApplication = WarehouseTransferApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateWarehouseTransfer_1.CreateWarehouseTransfer,
        EditWarehouseTransfer_1.EditWarehouseTransfer,
        DeleteWarehouseTransfer_1.DeleteWarehouseTransfer,
        GetWarehouseTransfer_1.GetWarehouseTransfer,
        GetWarehouseTransfers_1.GetWarehouseTransfers,
        InitiateWarehouseTransfer_1.InitiateWarehouseTransfer,
        TransferredWarehouseTransfer_1.TransferredWarehouseTransfer,
        BulkDeleteWarehouseTransfers_service_1.BulkDeleteWarehouseTransfersService,
        ValidateBulkDeleteWarehouseTransfers_service_1.ValidateBulkDeleteWarehouseTransfersService])
], WarehouseTransferApplication);
//# sourceMappingURL=WarehouseTransferApplication.js.map