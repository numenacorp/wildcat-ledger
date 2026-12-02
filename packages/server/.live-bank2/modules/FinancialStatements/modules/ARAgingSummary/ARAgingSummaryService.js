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
exports.ARAgingSummaryService = void 0;
const ARAgingSummarySheet_1 = require("./ARAgingSummarySheet");
const ARAgingSummaryMeta_1 = require("./ARAgingSummaryMeta");
const utils_1 = require("./utils");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../../common/events/events");
const ARAgingSummaryRepository_1 = require("./ARAgingSummaryRepository");
let ARAgingSummaryService = class ARAgingSummaryService {
    constructor(ARAgingSummaryMeta, ARAgingSummaryRepository, eventPublisher) {
        this.ARAgingSummaryMeta = ARAgingSummaryMeta;
        this.ARAgingSummaryRepository = ARAgingSummaryRepository;
        this.eventPublisher = eventPublisher;
    }
    async ARAgingSummary(query) {
        const filter = {
            ...(0, utils_1.getARAgingSummaryDefaultQuery)(),
            ...query,
        };
        this.ARAgingSummaryRepository.setFilter(filter);
        await this.ARAgingSummaryRepository.load();
        const meta = await this.ARAgingSummaryMeta.meta(filter);
        const ARAgingSummaryReport = new ARAgingSummarySheet_1.ARAgingSummarySheet(filter, this.ARAgingSummaryRepository, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        const data = ARAgingSummaryReport.reportData();
        const columns = ARAgingSummaryReport.reportColumns();
        await this.eventPublisher.emitAsync(events_1.events.reports.onReceivableAgingViewed, { query });
        return {
            data,
            columns,
            query: filter,
            meta,
        };
    }
};
exports.ARAgingSummaryService = ARAgingSummaryService;
exports.ARAgingSummaryService = ARAgingSummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ARAgingSummaryMeta_1.ARAgingSummaryMeta,
        ARAgingSummaryRepository_1.ARAgingSummaryRepository,
        event_emitter_1.EventEmitter2])
], ARAgingSummaryService);
//# sourceMappingURL=ARAgingSummaryService.js.map