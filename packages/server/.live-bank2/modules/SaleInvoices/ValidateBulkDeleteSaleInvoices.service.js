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
exports.ValidateBulkDeleteSaleInvoicesService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
const DeleteSaleInvoice_service_1 = require("./commands/DeleteSaleInvoice.service");
let ValidateBulkDeleteSaleInvoicesService = class ValidateBulkDeleteSaleInvoicesService {
    constructor(deleteSaleInvoiceService, tenantKnex) {
        this.deleteSaleInvoiceService = deleteSaleInvoiceService;
        this.tenantKnex = tenantKnex;
    }
    async validateBulkDeleteSaleInvoices(saleInvoiceIds) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        try {
            const deletableIds = [];
            const nonDeletableIds = [];
            for (const saleInvoiceId of saleInvoiceIds) {
                try {
                    await this.deleteSaleInvoiceService.deleteSaleInvoice(saleInvoiceId, trx);
                    deletableIds.push(saleInvoiceId);
                }
                catch (_error) {
                    nonDeletableIds.push(saleInvoiceId);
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
exports.ValidateBulkDeleteSaleInvoicesService = ValidateBulkDeleteSaleInvoicesService;
exports.ValidateBulkDeleteSaleInvoicesService = ValidateBulkDeleteSaleInvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [DeleteSaleInvoice_service_1.DeleteSaleInvoice, Function])
], ValidateBulkDeleteSaleInvoicesService);
//# sourceMappingURL=ValidateBulkDeleteSaleInvoices.service.js.map