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
exports.TransactionsByReferenceRepository = void 0;
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const common_1 = require("@nestjs/common");
let TransactionsByReferenceRepository = class TransactionsByReferenceRepository {
    constructor(accountTransactionModel) {
        this.accountTransactionModel = accountTransactionModel;
    }
    async getTransactions(referenceId, referenceType, basis) {
        return this.accountTransactionModel()
            .query()
            .skipUndefined()
            .where('reference_id', referenceId)
            .where('reference_type', referenceType)
            .modify('filterByBasis', basis)
            .withGraphFetched('account');
    }
};
exports.TransactionsByReferenceRepository = TransactionsByReferenceRepository;
exports.TransactionsByReferenceRepository = TransactionsByReferenceRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __metadata("design:paramtypes", [Function])
], TransactionsByReferenceRepository);
//# sourceMappingURL=TransactionsByReferenceRepository.js.map