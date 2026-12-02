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
exports.UncategorizedTransactionsImportable = void 0;
const common_1 = require("@nestjs/common");
const yup = require("yup");
const uniqid = require("uniqid");
const Importable_1 = require("../../Import/Importable");
const CreateUncategorizedTransaction_service_1 = require("./CreateUncategorizedTransaction.service");
const constants_1 = require("../../BankingTransactions/constants");
const Account_model_1 = require("../../Accounts/models/Account.model");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
let UncategorizedTransactionsImportable = class UncategorizedTransactionsImportable extends Importable_1.Importable {
    constructor(createUncategorizedTransaction, accountModel) {
        super();
        this.createUncategorizedTransaction = createUncategorizedTransaction;
        this.accountModel = accountModel;
    }
    async importable(createDTO, trx) {
        return this.createUncategorizedTransaction.create(createDTO, trx);
    }
    transform(createDTO, context) {
        return {
            ...createDTO,
            accountId: context.import.paramsParsed.accountId,
            batch: context.import.paramsParsed.batch,
        };
    }
    sampleData() {
        return constants_1.BankTransactionsSampleData;
    }
    paramsValidationSchema() {
        return yup.object().shape({
            accountId: yup.number().required(),
        });
    }
    async validateParams(params) {
        if (params.accountId) {
            await this.accountModel()
                .query()
                .findById(params.accountId)
                .throwIfNotFound({});
        }
    }
    transformParams(parmas) {
        const batch = uniqid();
        return {
            ...parmas,
            batch,
        };
    }
};
exports.UncategorizedTransactionsImportable = UncategorizedTransactionsImportable;
exports.UncategorizedTransactionsImportable = UncategorizedTransactionsImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: UncategorizedBankTransaction_1.UncategorizedBankTransaction.name }),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [CreateUncategorizedTransaction_service_1.CreateUncategorizedTransactionService, Function])
], UncategorizedTransactionsImportable);
//# sourceMappingURL=UncategorizedTransactionsImportable.js.map