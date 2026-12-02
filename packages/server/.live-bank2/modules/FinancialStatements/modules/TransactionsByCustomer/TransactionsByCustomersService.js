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
exports.TransactionsByCustomersSheet = void 0;
const nestjs_i18n_1 = require("nestjs-i18n");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const TransactionsByCustomersRepository_1 = require("./TransactionsByCustomersRepository");
const TransactionsByCustomersMeta_1 = require("./TransactionsByCustomersMeta");
const utils_1 = require("./utils");
const TransactionsByCustomers_1 = require("./TransactionsByCustomers");
const events_1 = require("../../../../common/events/events");
let TransactionsByCustomersSheet = class TransactionsByCustomersSheet {
    constructor(transactionsByCustomersMeta, transactionsByCustomersRepository, eventPublisher, i18n) {
        this.transactionsByCustomersMeta = transactionsByCustomersMeta;
        this.transactionsByCustomersRepository = transactionsByCustomersRepository;
        this.eventPublisher = eventPublisher;
        this.i18n = i18n;
    }
    async transactionsByCustomers(query) {
        const filter = {
            ...(0, utils_1.getTransactionsByCustomerDefaultQuery)(),
            ...query,
        };
        this.transactionsByCustomersRepository.setFilter(filter);
        await this.transactionsByCustomersRepository.asyncInit();
        const meta = await this.transactionsByCustomersMeta.meta(filter);
        const reportInstance = new TransactionsByCustomers_1.TransactionsByCustomers(filter, this.transactionsByCustomersRepository, this.i18n, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        await this.eventPublisher.emitAsync(events_1.events.reports.onCustomerTransactionsViewed, { query });
        return {
            data: reportInstance.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.TransactionsByCustomersSheet = TransactionsByCustomersSheet;
exports.TransactionsByCustomersSheet = TransactionsByCustomersSheet = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByCustomersMeta_1.TransactionsByCustomersMeta,
        TransactionsByCustomersRepository_1.TransactionsByCustomersRepository,
        event_emitter_1.EventEmitter2,
        nestjs_i18n_1.I18nService])
], TransactionsByCustomersSheet);
//# sourceMappingURL=TransactionsByCustomersService.js.map