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
exports.SaleReceiptActivateBranches = void 0;
const common_1 = require("@nestjs/common");
const SaleReceipt_1 = require("../../../SaleReceipts/models/SaleReceipt");
let SaleReceiptActivateBranches = class SaleReceiptActivateBranches {
    constructor(saleReceiptModel) {
        this.saleReceiptModel = saleReceiptModel;
        this.updateReceiptsWithBranch = async (primaryBranchId, trx) => {
            await this.saleReceiptModel()
                .query(trx)
                .update({ branchId: primaryBranchId });
        };
    }
};
exports.SaleReceiptActivateBranches = SaleReceiptActivateBranches;
exports.SaleReceiptActivateBranches = SaleReceiptActivateBranches = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [Function])
], SaleReceiptActivateBranches);
//# sourceMappingURL=SaleReceiptBranchesActivate.js.map