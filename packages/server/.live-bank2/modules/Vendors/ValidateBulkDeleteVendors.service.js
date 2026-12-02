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
exports.ValidateBulkDeleteVendorsService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
const DeleteVendor_service_1 = require("./commands/DeleteVendor.service");
const ModelHasRelations_exception_1 = require("../../common/exceptions/ModelHasRelations.exception");
const ServiceError_1 = require("../Items/ServiceError");
let ValidateBulkDeleteVendorsService = class ValidateBulkDeleteVendorsService {
    constructor(deleteVendorService, tenantKnex) {
        this.deleteVendorService = deleteVendorService;
        this.tenantKnex = tenantKnex;
    }
    async validateBulkDeleteVendors(vendorIds) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        try {
            const deletableIds = [];
            const nonDeletableIds = [];
            for (const vendorId of vendorIds) {
                try {
                    await this.deleteVendorService.deleteVendor(vendorId, trx);
                    deletableIds.push(vendorId);
                }
                catch (error) {
                    if (error instanceof ModelHasRelations_exception_1.ModelHasRelationsError ||
                        (error instanceof ServiceError_1.ServiceError &&
                            error.errorType === 'VENDOR_HAS_TRANSACTIONS')) {
                        nonDeletableIds.push(vendorId);
                    }
                    else {
                        nonDeletableIds.push(vendorId);
                    }
                }
            }
            await trx.rollback();
            return {
                deletableCount: deletableIds.length,
                nonDeletableCount: nonDeletableIds.length,
                deletableIds,
                nonDeletableIds,
            };
        }
        catch (error) {
            await trx.rollback();
            throw error;
        }
    }
};
exports.ValidateBulkDeleteVendorsService = ValidateBulkDeleteVendorsService;
exports.ValidateBulkDeleteVendorsService = ValidateBulkDeleteVendorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [DeleteVendor_service_1.DeleteVendorService, Function])
], ValidateBulkDeleteVendorsService);
//# sourceMappingURL=ValidateBulkDeleteVendors.service.js.map