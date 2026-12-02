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
exports.JournalSheetService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_i18n_1 = require("nestjs-i18n");
const JournalSheet_1 = require("./JournalSheet");
const JournalSheetMeta_1 = require("./JournalSheetMeta");
const constant_1 = require("./constant");
const events_1 = require("../../../../common/events/events");
const JournalSheetRepository_1 = require("./JournalSheetRepository");
let JournalSheetService = class JournalSheetService {
    constructor(journalSheetMeta, journalRepository, eventPublisher, i18n) {
        this.journalSheetMeta = journalSheetMeta;
        this.journalRepository = journalRepository;
        this.eventPublisher = eventPublisher;
        this.i18n = i18n;
    }
    async journalSheet(query) {
        const filter = {
            ...(0, constant_1.getJournalSheetDefaultQuery)(),
            ...query,
        };
        this.journalRepository.setFilter(query);
        await this.journalRepository.load();
        filter.basis = this.journalRepository.basis;
        const meta = await this.journalSheetMeta.meta(filter);
        const journalSheetInstance = new JournalSheet_1.JournalSheet(filter, this.journalRepository, this.i18n, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        const journalSheetData = journalSheetInstance.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onJournalViewed, {
            query,
        });
        return {
            data: journalSheetData,
            query: filter,
            meta,
        };
    }
};
exports.JournalSheetService = JournalSheetService;
exports.JournalSheetService = JournalSheetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [JournalSheetMeta_1.JournalSheetMeta,
        JournalSheetRepository_1.JournalSheetRepository,
        event_emitter_1.EventEmitter2,
        nestjs_i18n_1.I18nService])
], JournalSheetService);
//# sourceMappingURL=JournalSheetService.js.map