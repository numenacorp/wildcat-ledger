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
exports.GeneralLedgerService = void 0;
const nestjs_i18n_1 = require("nestjs-i18n");
const GeneralLedgerMeta_1 = require("./GeneralLedgerMeta");
const GeneralLedgerRepository_1 = require("./GeneralLedgerRepository");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const GeneralLedger_1 = require("./GeneralLedger");
const events_1 = require("../../../../common/events/events");
const _utils_1 = require("./_utils");
let GeneralLedgerService = class GeneralLedgerService {
    constructor(generalLedgerMeta, eventEmitter, generalLedgerRepository, i18n) {
        this.generalLedgerMeta = generalLedgerMeta;
        this.eventEmitter = eventEmitter;
        this.generalLedgerRepository = generalLedgerRepository;
        this.i18n = i18n;
    }
    async generalLedger(query) {
        const filter = {
            ...(0, _utils_1.getGeneralLedgerReportQuery)(),
            ...query,
        };
        this.generalLedgerRepository.setFilter(filter);
        await this.generalLedgerRepository.asyncInitialize();
        const meta = await this.generalLedgerMeta.meta(filter);
        const generalLedgerInstance = new GeneralLedger_1.GeneralLedgerSheet(filter, this.generalLedgerRepository, this.i18n, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        const reportData = generalLedgerInstance.reportData();
        await this.eventEmitter.emitAsync(events_1.events.reports.onGeneralLedgerViewed, {});
        return {
            data: reportData,
            query: filter,
            meta,
        };
    }
};
exports.GeneralLedgerService = GeneralLedgerService;
exports.GeneralLedgerService = GeneralLedgerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GeneralLedgerMeta_1.GeneralLedgerMeta,
        event_emitter_1.EventEmitter2,
        GeneralLedgerRepository_1.GeneralLedgerRepository,
        nestjs_i18n_1.I18nService])
], GeneralLedgerService);
//# sourceMappingURL=GeneralLedgerService.js.map