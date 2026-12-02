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
var MatchTransactionsTypes_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchTransactionsTypes = void 0;
const GetMatchedTransactionsByExpenses_1 = require("../queries/GetMatchedTransactionsByExpenses");
const GetMatchedTransactionsByBills_service_1 = require("../queries/GetMatchedTransactionsByBills.service");
const GetMatchedTransactionsByManualJournals_service_1 = require("../queries/GetMatchedTransactionsByManualJournals.service");
const MatchTransactionsTypesRegistry_1 = require("./MatchTransactionsTypesRegistry");
const GetMatchedTransactionsByInvoices_service_1 = require("../queries/GetMatchedTransactionsByInvoices.service");
const GetMatchedTransactionsByCashflow_1 = require("../queries/GetMatchedTransactionsByCashflow");
const common_1 = require("@nestjs/common");
let MatchTransactionsTypes = MatchTransactionsTypes_1 = class MatchTransactionsTypes {
    constructor(getMatchedInvoicesService, getMatchedBillsService, getMatchedExpensesService, getMatchedManualJournalsService, getMatchedCashflowService) {
        this.getMatchedInvoicesService = getMatchedInvoicesService;
        this.getMatchedBillsService = getMatchedBillsService;
        this.getMatchedExpensesService = getMatchedExpensesService;
        this.getMatchedManualJournalsService = getMatchedManualJournalsService;
        this.getMatchedCashflowService = getMatchedCashflowService;
        this.types = [];
        this.boot();
    }
    get registered() {
        return [
            { type: 'SaleInvoice', service: this.getMatchedInvoicesService },
            { type: 'Bill', service: this.getMatchedBillsService },
            { type: 'Expense', service: this.getMatchedExpensesService },
            {
                type: 'ManualJournal',
                service: this.getMatchedManualJournalsService,
            },
            {
                type: 'CashflowTransaction',
                service: this.getMatchedCashflowService,
            },
        ];
    }
    get registry() {
        return MatchTransactionsTypes_1.registry;
    }
    boot() {
        const instance = MatchTransactionsTypesRegistry_1.MatchTransactionsTypesRegistry.getInstance();
        this.registered.forEach((registered) => {
            instance.register(registered.type, registered.service);
        });
        MatchTransactionsTypes_1.registry = instance;
    }
};
exports.MatchTransactionsTypes = MatchTransactionsTypes;
exports.MatchTransactionsTypes = MatchTransactionsTypes = MatchTransactionsTypes_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetMatchedTransactionsByInvoices_service_1.GetMatchedTransactionsByInvoices,
        GetMatchedTransactionsByBills_service_1.GetMatchedTransactionsByBills,
        GetMatchedTransactionsByExpenses_1.GetMatchedTransactionsByExpenses,
        GetMatchedTransactionsByManualJournals_service_1.GetMatchedTransactionsByManualJournals,
        GetMatchedTransactionsByCashflow_1.GetMatchedTransactionsByCashflow])
], MatchTransactionsTypes);
//# sourceMappingURL=MatchTransactionsTypes.js.map