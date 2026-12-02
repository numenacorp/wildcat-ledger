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
exports.DeleteUncategorizedTransactionsOnAccountDeleting = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const RevertRecognizedTransactions_service_1 = require("../../BankingTranasctionsRegonize/commands/RevertRecognizedTransactions.service");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const DeleteBankRules_service_1 = require("../../BankRules/commands/DeleteBankRules.service");
const BankRule_1 = require("../../BankRules/models/BankRule");
let DeleteUncategorizedTransactionsOnAccountDeleting = class DeleteUncategorizedTransactionsOnAccountDeleting {
    constructor(deleteBankRules, revertRecognizedTransactins, bankRuleModel, uncategorizedCashflowTransactionModel) {
        this.deleteBankRules = deleteBankRules;
        this.revertRecognizedTransactins = revertRecognizedTransactins;
        this.bankRuleModel = bankRuleModel;
        this.uncategorizedCashflowTransactionModel = uncategorizedCashflowTransactionModel;
    }
    async handleDeleteBankRulesOnAccountDeleting({ oldAccount, trx, }) {
        const foundAssociatedRules = await this.bankRuleModel()
            .query(trx)
            .where('applyIfAccountId', oldAccount.id);
        const foundAssociatedRulesIds = foundAssociatedRules.map((rule) => rule.id);
        await this.revertRecognizedTransactins.revertRecognizedTransactions(foundAssociatedRulesIds, null, trx);
        await this.uncategorizedCashflowTransactionModel()
            .query(trx)
            .where('accountId', oldAccount.id)
            .delete();
        await this.deleteBankRules.deleteBankRules(foundAssociatedRulesIds, trx);
    }
};
exports.DeleteUncategorizedTransactionsOnAccountDeleting = DeleteUncategorizedTransactionsOnAccountDeleting;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.accounts.onDelete),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeleteUncategorizedTransactionsOnAccountDeleting.prototype, "handleDeleteBankRulesOnAccountDeleting", null);
exports.DeleteUncategorizedTransactionsOnAccountDeleting = DeleteUncategorizedTransactionsOnAccountDeleting = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BankRule_1.BankRule.name)),
    __param(3, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [DeleteBankRules_service_1.DeleteBankRulesService,
        RevertRecognizedTransactions_service_1.RevertRecognizedTransactionsService, Function, Function])
], DeleteUncategorizedTransactionsOnAccountDeleting);
//# sourceMappingURL=DeleteUncategorizedTransactionsOnAccountDeleting.js.map