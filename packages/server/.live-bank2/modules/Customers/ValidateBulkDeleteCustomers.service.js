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
exports.ValidateBulkDeleteCustomersService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
const DeleteCustomer_service_1 = require("./commands/DeleteCustomer.service");
const ModelHasRelations_exception_1 = require("../../common/exceptions/ModelHasRelations.exception");
const ServiceError_1 = require("../Items/ServiceError");
let ValidateBulkDeleteCustomersService = class ValidateBulkDeleteCustomersService {
    constructor(deleteCustomerService, tenantKnex) {
        this.deleteCustomerService = deleteCustomerService;
        this.tenantKnex = tenantKnex;
    }
    async validateBulkDeleteCustomers(customerIds) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        try {
            const deletableIds = [];
            const nonDeletableIds = [];
            for (const customerId of customerIds) {
                try {
                    await this.deleteCustomerService.deleteCustomer(customerId, trx);
                    deletableIds.push(customerId);
                }
                catch (error) {
                    if (error instanceof ModelHasRelations_exception_1.ModelHasRelationsError ||
                        (error instanceof ServiceError_1.ServiceError &&
                            error.errorType === 'CUSTOMER_HAS_TRANSACTIONS')) {
                        nonDeletableIds.push(customerId);
                    }
                    else {
                        nonDeletableIds.push(customerId);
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
exports.ValidateBulkDeleteCustomersService = ValidateBulkDeleteCustomersService;
exports.ValidateBulkDeleteCustomersService = ValidateBulkDeleteCustomersService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [DeleteCustomer_service_1.DeleteCustomer, Function])
], ValidateBulkDeleteCustomersService);
//# sourceMappingURL=ValidateBulkDeleteCustomers.service.js.map