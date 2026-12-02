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
exports.ValidateBulkDeletePaymentReceivedService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
const DeletePaymentReceived_service_1 = require("./commands/DeletePaymentReceived.service");
let ValidateBulkDeletePaymentReceivedService = class ValidateBulkDeletePaymentReceivedService {
    constructor(deletePaymentReceivedService, tenantKnex) {
        this.deletePaymentReceivedService = deletePaymentReceivedService;
        this.tenantKnex = tenantKnex;
    }
    async validateBulkDeletePaymentReceived(paymentReceiveIds) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        try {
            const deletableIds = [];
            const nonDeletableIds = [];
            for (const paymentReceiveId of paymentReceiveIds) {
                try {
                    await this.deletePaymentReceivedService.deletePaymentReceive(paymentReceiveId, trx);
                    deletableIds.push(paymentReceiveId);
                }
                catch (_error) {
                    nonDeletableIds.push(paymentReceiveId);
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
exports.ValidateBulkDeletePaymentReceivedService = ValidateBulkDeletePaymentReceivedService;
exports.ValidateBulkDeletePaymentReceivedService = ValidateBulkDeletePaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [DeletePaymentReceived_service_1.DeletePaymentReceivedService, Function])
], ValidateBulkDeletePaymentReceivedService);
//# sourceMappingURL=ValidateBulkDeletePaymentReceived.service.js.map