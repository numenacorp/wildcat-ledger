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
exports.VendorBalanceSummaryService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const VendorBalanceSummary_1 = require("./VendorBalanceSummary");
const VendorBalanceSummaryRepository_1 = require("./VendorBalanceSummaryRepository");
const VendorBalanceSummaryMeta_1 = require("./VendorBalanceSummaryMeta");
const utils_1 = require("./utils");
const events_1 = require("../../../../common/events/events");
let VendorBalanceSummaryService = class VendorBalanceSummaryService {
    constructor(vendorBalanceSummaryRepository, vendorBalanceSummaryMeta, eventEmitter) {
        this.vendorBalanceSummaryRepository = vendorBalanceSummaryRepository;
        this.vendorBalanceSummaryMeta = vendorBalanceSummaryMeta;
        this.eventEmitter = eventEmitter;
    }
    async vendorBalanceSummary(query) {
        const filter = { ...(0, utils_1.getVendorBalanceSummaryDefaultQuery)(), ...query };
        this.vendorBalanceSummaryRepository.setFilter(filter);
        await this.vendorBalanceSummaryRepository.asyncInit();
        const meta = await this.vendorBalanceSummaryMeta.meta(filter);
        const reportInstance = new VendorBalanceSummary_1.VendorBalanceSummaryReport(this.vendorBalanceSummaryRepository, filter, { baseCurrency: meta.baseCurrency, dateFormat: meta.dateFormat });
        await this.eventEmitter.emitAsync(events_1.events.reports.onVendorBalanceSummaryViewed, { query });
        return {
            data: reportInstance.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.VendorBalanceSummaryService = VendorBalanceSummaryService;
exports.VendorBalanceSummaryService = VendorBalanceSummaryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [VendorBalanceSummaryRepository_1.VendorBalanceSummaryRepository,
        VendorBalanceSummaryMeta_1.VendorBalanceSummaryMeta,
        event_emitter_1.EventEmitter2])
], VendorBalanceSummaryService);
//# sourceMappingURL=VendorBalanceSummaryService.js.map