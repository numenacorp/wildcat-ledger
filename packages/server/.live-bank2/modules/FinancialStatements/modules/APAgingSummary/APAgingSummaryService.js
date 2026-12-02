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
exports.APAgingSummaryService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../../common/events/events");
const APAgingSummarySheet_1 = require("./APAgingSummarySheet");
const APAgingSummaryMeta_1 = require("./APAgingSummaryMeta");
const utils_1 = require("./utils");
const APAgingSummaryRepository_1 = require("./APAgingSummaryRepository");
let APAgingSummaryService = class APAgingSummaryService {
    constructor(APAgingSummaryMeta, eventPublisher, APAgingSummaryRepository) {
        this.APAgingSummaryMeta = APAgingSummaryMeta;
        this.eventPublisher = eventPublisher;
        this.APAgingSummaryRepository = APAgingSummaryRepository;
    }
    async APAgingSummary(query) {
        const filter = {
            ...(0, utils_1.getAPAgingSummaryDefaultQuery)(),
            ...query,
        };
        this.APAgingSummaryRepository.setFilter(filter);
        await this.APAgingSummaryRepository.load();
        const meta = await this.APAgingSummaryMeta.meta(filter);
        const APAgingSummaryReport = new APAgingSummarySheet_1.APAgingSummarySheet(filter, this.APAgingSummaryRepository, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        const data = APAgingSummaryReport.reportData();
        const columns = APAgingSummaryReport.reportColumns();
        await this.eventPublisher.emitAsync(events_1.events.reports.onPayableAgingViewed, {
            query,
        });
        return {
            data,
            columns,
            query: filter,
            meta,
        };
    }
};
exports.APAgingSummaryService = APAgingSummaryService;
exports.APAgingSummaryService = APAgingSummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [APAgingSummaryMeta_1.APAgingSummaryMeta,
        event_emitter_1.EventEmitter2,
        APAgingSummaryRepository_1.APAgingSummaryRepository])
], APAgingSummaryService);
//# sourceMappingURL=APAgingSummaryService.js.map