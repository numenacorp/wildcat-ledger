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
exports.ProfitLossSheetService = void 0;
const ProfitLossSheet_1 = require("./ProfitLossSheet");
const utils_1 = require("./utils");
const ProfitLossSheetRepository_1 = require("./ProfitLossSheetRepository");
const ProfitLossSheetMeta_1 = require("./ProfitLossSheetMeta");
const events_1 = require("../../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
let ProfitLossSheetService = class ProfitLossSheetService {
    constructor(profitLossSheetMeta, eventPublisher, i18nService, profitLossRepository) {
        this.profitLossSheetMeta = profitLossSheetMeta;
        this.eventPublisher = eventPublisher;
        this.i18nService = i18nService;
        this.profitLossRepository = profitLossRepository;
        this.profitLossSheet = async (query) => {
            const filter = (0, utils_1.mergeQueryWithDefaults)(query);
            this.profitLossRepository.setFilter(filter);
            await this.profitLossRepository.asyncInitialize();
            const meta = await this.profitLossSheetMeta.meta(filter);
            const profitLossInstance = new ProfitLossSheet_1.default(this.profitLossRepository, filter, this.i18nService, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
            const data = profitLossInstance.reportData();
            await this.eventPublisher.emitAsync(events_1.events.reports.onProfitLossSheetViewed, { query });
            return {
                query: filter,
                data,
                meta,
            };
        };
    }
};
exports.ProfitLossSheetService = ProfitLossSheetService;
exports.ProfitLossSheetService = ProfitLossSheetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ProfitLossSheetMeta_1.ProfitLossSheetMeta,
        event_emitter_1.EventEmitter2,
        nestjs_i18n_1.I18nService,
        ProfitLossSheetRepository_1.ProfitLossSheetRepository])
], ProfitLossSheetService);
//# sourceMappingURL=ProfitLossSheetService.js.map