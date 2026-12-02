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
exports.BalanceSheetInjectable = void 0;
const BalanceSheetRepository_1 = require("./BalanceSheetRepository");
const BalanceSheetMeta_1 = require("./BalanceSheetMeta");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../../common/events/events");
const BalanceSheet_1 = require("./BalanceSheet");
const constants_1 = require("./constants");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const nestjs_i18n_1 = require("nestjs-i18n");
let BalanceSheetInjectable = class BalanceSheetInjectable {
    constructor(balanceSheetMeta, eventPublisher, tenancyContext, i18n, balanceSheetRepository) {
        this.balanceSheetMeta = balanceSheetMeta;
        this.eventPublisher = eventPublisher;
        this.tenancyContext = tenancyContext;
        this.i18n = i18n;
        this.balanceSheetRepository = balanceSheetRepository;
    }
    async balanceSheet(query) {
        const filter = {
            ...(0, constants_1.getBalanceSheetDefaultQuery)(),
            ...query,
        };
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        await this.balanceSheetRepository.asyncInitialize(filter);
        const meta = await this.balanceSheetMeta.meta(filter);
        const balanceSheetInstanace = new BalanceSheet_1.BalanceSheet(filter, this.balanceSheetRepository, this.i18n, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        const data = balanceSheetInstanace.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onBalanceSheetViewed, {
            query,
        });
        return {
            query: filter,
            data,
            meta,
        };
    }
};
exports.BalanceSheetInjectable = BalanceSheetInjectable;
exports.BalanceSheetInjectable = BalanceSheetInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BalanceSheetMeta_1.BalanceSheetMetaInjectable,
        event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext,
        nestjs_i18n_1.I18nService,
        BalanceSheetRepository_1.BalanceSheetRepository])
], BalanceSheetInjectable);
//# sourceMappingURL=BalanceSheetInjectable.js.map