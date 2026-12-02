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
exports.BulkDeletePaymentReceivedService = void 0;
const common_1 = require("@nestjs/common");
const promise_pool_1 = require("@supercharge/promise-pool");
const lodash_1 = require("lodash");
const DeletePaymentReceived_service_1 = require("./commands/DeletePaymentReceived.service");
let BulkDeletePaymentReceivedService = class BulkDeletePaymentReceivedService {
    constructor(deletePaymentReceivedService) {
        this.deletePaymentReceivedService = deletePaymentReceivedService;
    }
    async bulkDeletePaymentReceived(paymentReceiveIds, options, _trx) {
        const { skipUndeletable = false } = options ?? {};
        const paymentsIds = (0, lodash_1.uniq)((0, lodash_1.castArray)(paymentReceiveIds));
        const results = await promise_pool_1.PromisePool.withConcurrency(1)
            .for(paymentsIds)
            .process(async (paymentReceiveId) => {
            try {
                await this.deletePaymentReceivedService.deletePaymentReceive(paymentReceiveId);
            }
            catch (error) {
                if (!skipUndeletable) {
                    throw error;
                }
            }
        });
        if (!skipUndeletable && results.errors && results.errors.length > 0) {
            throw results.errors[0].raw;
        }
    }
};
exports.BulkDeletePaymentReceivedService = BulkDeletePaymentReceivedService;
exports.BulkDeletePaymentReceivedService = BulkDeletePaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [DeletePaymentReceived_service_1.DeletePaymentReceivedService])
], BulkDeletePaymentReceivedService);
//# sourceMappingURL=BulkDeletePaymentReceived.service.js.map