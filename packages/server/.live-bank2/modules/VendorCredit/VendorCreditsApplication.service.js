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
exports.VendorCreditsApplicationService = void 0;
const CreateVendorCredit_service_1 = require("./commands/CreateVendorCredit.service");
const DeleteVendorCredit_service_1 = require("./commands/DeleteVendorCredit.service");
const EditVendorCredit_service_1 = require("./commands/EditVendorCredit.service");
const GetVendorCredit_service_1 = require("./queries/GetVendorCredit.service");
const common_1 = require("@nestjs/common");
const OpenVendorCredit_service_1 = require("./commands/OpenVendorCredit.service");
const GetVendorCredits_service_1 = require("./queries/GetVendorCredits.service");
const BulkDeleteVendorCredits_service_1 = require("./BulkDeleteVendorCredits.service");
const ValidateBulkDeleteVendorCredits_service_1 = require("./ValidateBulkDeleteVendorCredits.service");
let VendorCreditsApplicationService = class VendorCreditsApplicationService {
    constructor(createVendorCreditService, editVendorCreditService, deleteVendorCreditService, getVendorCreditService, openVendorCreditService, getVendorCreditsService, bulkDeleteVendorCreditsService, validateBulkDeleteVendorCreditsService) {
        this.createVendorCreditService = createVendorCreditService;
        this.editVendorCreditService = editVendorCreditService;
        this.deleteVendorCreditService = deleteVendorCreditService;
        this.getVendorCreditService = getVendorCreditService;
        this.openVendorCreditService = openVendorCreditService;
        this.getVendorCreditsService = getVendorCreditsService;
        this.bulkDeleteVendorCreditsService = bulkDeleteVendorCreditsService;
        this.validateBulkDeleteVendorCreditsService = validateBulkDeleteVendorCreditsService;
    }
    createVendorCredit(dto, trx) {
        return this.createVendorCreditService.newVendorCredit(dto, trx);
    }
    openVendorCredit(vendorCreditId) {
        return this.openVendorCreditService.openVendorCredit(vendorCreditId);
    }
    editVendorCredit(vendorCreditId, dto, trx) {
        return this.editVendorCreditService.editVendorCredit(vendorCreditId, dto, trx);
    }
    deleteVendorCredit(vendorCreditId, trx) {
        return this.deleteVendorCreditService.deleteVendorCredit(vendorCreditId, trx);
    }
    getVendorCredit(vendorCreditId, trx) {
        return this.getVendorCreditService.getVendorCredit(vendorCreditId, trx);
    }
    getVendorCredits(query) {
        return this.getVendorCreditsService.getVendorCredits(query);
    }
    bulkDeleteVendorCredits(vendorCreditIds, options) {
        return this.bulkDeleteVendorCreditsService.bulkDeleteVendorCredits(vendorCreditIds, options);
    }
    validateBulkDeleteVendorCredits(vendorCreditIds) {
        return this.validateBulkDeleteVendorCreditsService.validateBulkDeleteVendorCredits(vendorCreditIds);
    }
};
exports.VendorCreditsApplicationService = VendorCreditsApplicationService;
exports.VendorCreditsApplicationService = VendorCreditsApplicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateVendorCredit_service_1.CreateVendorCreditService,
        EditVendorCredit_service_1.EditVendorCreditService,
        DeleteVendorCredit_service_1.DeleteVendorCreditService,
        GetVendorCredit_service_1.GetVendorCreditService,
        OpenVendorCredit_service_1.OpenVendorCreditService,
        GetVendorCredits_service_1.GetVendorCreditsService,
        BulkDeleteVendorCredits_service_1.BulkDeleteVendorCreditsService,
        ValidateBulkDeleteVendorCredits_service_1.ValidateBulkDeleteVendorCreditsService])
], VendorCreditsApplicationService);
//# sourceMappingURL=VendorCreditsApplication.service.js.map