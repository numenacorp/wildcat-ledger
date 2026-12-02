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
exports.BillActivateBranches = void 0;
const common_1 = require("@nestjs/common");
const Bill_1 = require("../../../Bills/models/Bill");
let BillActivateBranches = class BillActivateBranches {
    constructor(billModel) {
        this.billModel = billModel;
        this.updateBillsWithBranch = async (primaryBranchId, trx) => {
            await this.billModel().query(trx).update({ branchId: primaryBranchId });
        };
    }
};
exports.BillActivateBranches = BillActivateBranches;
exports.BillActivateBranches = BillActivateBranches = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [Function])
], BillActivateBranches);
//# sourceMappingURL=BillBranchesActivate.js.map