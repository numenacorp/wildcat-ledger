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
exports.VendorsApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateVendor_service_1 = require("./commands/CreateVendor.service");
const EditVendor_service_1 = require("./commands/EditVendor.service");
const DeleteVendor_service_1 = require("./commands/DeleteVendor.service");
const EditOpeningBalanceVendor_service_1 = require("./commands/EditOpeningBalanceVendor.service");
const GetVendor_1 = require("./queries/GetVendor");
const GetVendors_service_1 = require("./queries/GetVendors.service");
const BulkDeleteVendors_service_1 = require("./BulkDeleteVendors.service");
const ValidateBulkDeleteVendors_service_1 = require("./ValidateBulkDeleteVendors.service");
let VendorsApplication = class VendorsApplication {
    constructor(createVendorService, editVendorService, deleteVendorService, editOpeningBalanceService, getVendorService, getVendorsService, bulkDeleteVendorsService, validateBulkDeleteVendorsService) {
        this.createVendorService = createVendorService;
        this.editVendorService = editVendorService;
        this.deleteVendorService = deleteVendorService;
        this.editOpeningBalanceService = editOpeningBalanceService;
        this.getVendorService = getVendorService;
        this.getVendorsService = getVendorsService;
        this.bulkDeleteVendorsService = bulkDeleteVendorsService;
        this.validateBulkDeleteVendorsService = validateBulkDeleteVendorsService;
    }
    createVendor(vendorDTO, trx) {
        return this.createVendorService.createVendor(vendorDTO, trx);
    }
    editVendor(vendorId, vendorDTO) {
        return this.editVendorService.editVendor(vendorId, vendorDTO);
    }
    deleteVendor(vendorId) {
        return this.deleteVendorService.deleteVendor(vendorId);
    }
    editOpeningBalance(vendorId, openingBalanceEditDTO) {
        return this.editOpeningBalanceService.editOpeningBalance(vendorId, openingBalanceEditDTO);
    }
    getVendor(vendorId) {
        return this.getVendorService.getVendor(vendorId);
    }
    getVendors(filterDTO) {
        return this.getVendorsService.getVendorsList(filterDTO);
    }
    bulkDeleteVendors(vendorIds, options) {
        return this.bulkDeleteVendorsService.bulkDeleteVendors(vendorIds, options);
    }
    validateBulkDeleteVendors(vendorIds) {
        return this.validateBulkDeleteVendorsService.validateBulkDeleteVendors(vendorIds);
    }
};
exports.VendorsApplication = VendorsApplication;
exports.VendorsApplication = VendorsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateVendor_service_1.CreateVendorService,
        EditVendor_service_1.EditVendorService,
        DeleteVendor_service_1.DeleteVendorService,
        EditOpeningBalanceVendor_service_1.EditOpeningBalanceVendorService,
        GetVendor_1.GetVendorService,
        GetVendors_service_1.GetVendorsService,
        BulkDeleteVendors_service_1.BulkDeleteVendorsService,
        ValidateBulkDeleteVendors_service_1.ValidateBulkDeleteVendorsService])
], VendorsApplication);
//# sourceMappingURL=VendorsApplication.service.js.map