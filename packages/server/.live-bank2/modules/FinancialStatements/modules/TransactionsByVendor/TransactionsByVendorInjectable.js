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
exports.TransactionsByVendorsInjectable = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const event_emitter_1 = require("@nestjs/event-emitter");
const TransactionsByVendor_1 = require("./TransactionsByVendor");
const TransactionsByVendorRepository_1 = require("./TransactionsByVendorRepository");
const TransactionsByVendorMeta_1 = require("./TransactionsByVendorMeta");
const utils_1 = require("./utils");
const events_1 = require("../../../../common/events/events");
let TransactionsByVendorsInjectable = class TransactionsByVendorsInjectable {
    constructor(transactionsByVendorRepository, transactionsByVendorMeta, eventPublisher, i18n) {
        this.transactionsByVendorRepository = transactionsByVendorRepository;
        this.transactionsByVendorMeta = transactionsByVendorMeta;
        this.eventPublisher = eventPublisher;
        this.i18n = i18n;
    }
    async transactionsByVendors(query) {
        const filter = { ...(0, utils_1.getTransactionsByVendorDefaultQuery)(), ...query };
        this.transactionsByVendorRepository.setFilter(filter);
        await this.transactionsByVendorRepository.asyncInit();
        const meta = await this.transactionsByVendorMeta.meta(filter);
        const reportInstance = new TransactionsByVendor_1.TransactionsByVendor(this.transactionsByVendorRepository, filter, this.i18n, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        await this.eventPublisher.emitAsync(events_1.events.reports.onVendorTransactionsViewed, { query });
        return {
            data: reportInstance.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.TransactionsByVendorsInjectable = TransactionsByVendorsInjectable;
exports.TransactionsByVendorsInjectable = TransactionsByVendorsInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByVendorRepository_1.TransactionsByVendorRepository,
        TransactionsByVendorMeta_1.TransactionsByVendorMeta,
        event_emitter_1.EventEmitter2,
        nestjs_i18n_1.I18nService])
], TransactionsByVendorsInjectable);
//# sourceMappingURL=TransactionsByVendorInjectable.js.map