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
exports.GetPendingBankAccountTransactions = void 0;
const common_1 = require("@nestjs/common");
const GetPendingBankAccountTransactionTransformer_1 = require("./GetPendingBankAccountTransactionTransformer");
const UncategorizedBankTransaction_1 = require("../models/UncategorizedBankTransaction");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetPendingBankAccountTransactions = class GetPendingBankAccountTransactions {
    constructor(transformerService, uncategorizedBankTransactionModel) {
        this.transformerService = transformerService;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getPendingTransactions(filter) {
        const _filter = {
            page: 1,
            pageSize: 20,
            ...filter,
        };
        const { results, pagination } = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            q.modify('pending');
            if (_filter?.accountId) {
                q.where('accountId', _filter.accountId);
            }
        })
            .pagination(_filter.page - 1, _filter.pageSize);
        const data = await this.transformerService.transform(results, new GetPendingBankAccountTransactionTransformer_1.GetPendingBankAccountTransactionTransformer());
        return { data, pagination };
    }
};
exports.GetPendingBankAccountTransactions = GetPendingBankAccountTransactions;
exports.GetPendingBankAccountTransactions = GetPendingBankAccountTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPendingBankAccountTransactions);
//# sourceMappingURL=GetPendingBankAccountTransaction.service.js.map