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
exports.CreateBankTransactionService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const composeAsync = require("async/compose");
const utils_1 = require("../utils");
const CommandCasflowValidator_service_1 = require("./CommandCasflowValidator.service");
const BankTransactionAutoIncrement_service_1 = require("./BankTransactionAutoIncrement.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const events_1 = require("../../../common/events/events");
const Account_model_1 = require("../../Accounts/models/Account.model");
const BankTransaction_1 = require("../models/BankTransaction");
const format_date_fields_1 = require("../../../utils/format-date-fields");
let CreateBankTransactionService = class CreateBankTransactionService {
    constructor(validator, uow, eventPublisher, autoIncrement, branchDTOTransform, bankTransactionModel, accountModel) {
        this.validator = validator;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.autoIncrement = autoIncrement;
        this.branchDTOTransform = branchDTOTransform;
        this.bankTransactionModel = bankTransactionModel;
        this.accountModel = accountModel;
        this.authorize = async (newCashflowTransactionDTO, creditAccount) => {
            const transactionType = (0, utils_1.transformCashflowTransactionType)(newCashflowTransactionDTO.transactionType);
            this.validator.validateCashflowTransactionType(transactionType);
            this.validator.validateCreditAccountWithCashflowType(creditAccount, transactionType);
        };
        this.transformCashflowTransactionDTO = async (newCashflowTransactionDTO, cashflowAccount, userId) => {
            const amount = newCashflowTransactionDTO.amount;
            const fromDTO = (0, lodash_1.pick)(newCashflowTransactionDTO, [
                'date',
                'referenceNo',
                'description',
                'transactionType',
                'exchangeRate',
                'cashflowAccountId',
                'creditAccountId',
                'branchId',
                'plaidTransactionId',
                'uncategorizedTransactionId',
            ]);
            const autoNextNumber = await this.autoIncrement.getNextTransactionNumber();
            const transactionNumber = newCashflowTransactionDTO.transactionNumber || autoNextNumber;
            const initialDTO = {
                amount,
                ...(0, format_date_fields_1.formatDateFields)(fromDTO, ['date']),
                transactionNumber,
                currencyCode: cashflowAccount.currencyCode,
                exchangeRate: fromDTO?.exchangeRate || 1,
                transactionType: (0, utils_1.transformCashflowTransactionType)(fromDTO.transactionType),
                userId,
                ...(newCashflowTransactionDTO.publish
                    ? {
                        publishedAt: new Date(),
                    }
                    : {}),
            };
            return composeAsync((this.branchDTOTransform.transformDTO))(initialDTO);
        };
        this.newCashflowTransaction = async (newTransactionDTO, userId) => {
            const cashflowAccount = await this.accountModel()
                .query()
                .findById(newTransactionDTO.cashflowAccountId)
                .throwIfNotFound();
            const creditAccount = await this.accountModel()
                .query()
                .findById(newTransactionDTO.creditAccountId)
                .throwIfNotFound();
            await this.authorize(newTransactionDTO, creditAccount);
            const cashflowTransactionObj = await this.transformCashflowTransactionDTO(newTransactionDTO, cashflowAccount, userId);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCreating, {
                    trx,
                    newTransactionDTO,
                });
                const cashflowTransaction = await this.bankTransactionModel()
                    .query(trx)
                    .upsertGraph(cashflowTransactionObj);
                await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCreated, {
                    newTransactionDTO,
                    cashflowTransaction,
                    trx,
                });
                return cashflowTransaction;
            });
        };
    }
};
exports.CreateBankTransactionService = CreateBankTransactionService;
exports.CreateBankTransactionService = CreateBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __param(6, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [CommandCasflowValidator_service_1.CommandBankTransactionValidator,
        UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BankTransactionAutoIncrement_service_1.BankTransactionAutoIncrement,
        BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer, Function, Function])
], CreateBankTransactionService);
//# sourceMappingURL=CreateBankTransaction.service.js.map