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
exports.TransactionsByCustomersTableInjectable = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const TransactionsByCustomersService_1 = require("./TransactionsByCustomersService");
const TransactionsByCustomersTable_1 = require("./TransactionsByCustomersTable");
let TransactionsByCustomersTableInjectable = class TransactionsByCustomersTableInjectable {
    constructor(transactionsByCustomerService, i18n) {
        this.transactionsByCustomerService = transactionsByCustomerService;
        this.i18n = i18n;
    }
    async table(filter) {
        const customersTransactions = await this.transactionsByCustomerService.transactionsByCustomers(filter);
        const table = new TransactionsByCustomersTable_1.TransactionsByCustomersTable(customersTransactions.data, this.i18n, customersTransactions.meta.dateFormat);
        return {
            table: {
                rows: table.tableRows(),
                columns: table.tableColumns(),
            },
            query: customersTransactions.query,
            meta: customersTransactions.meta,
        };
    }
};
exports.TransactionsByCustomersTableInjectable = TransactionsByCustomersTableInjectable;
exports.TransactionsByCustomersTableInjectable = TransactionsByCustomersTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByCustomersService_1.TransactionsByCustomersSheet,
        nestjs_i18n_1.I18nService])
], TransactionsByCustomersTableInjectable);
//# sourceMappingURL=TransactionsByCustomersTableInjectable.js.map