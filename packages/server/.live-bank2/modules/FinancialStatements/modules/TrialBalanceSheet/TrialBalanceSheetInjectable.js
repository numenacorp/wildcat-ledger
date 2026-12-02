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
exports.TrialBalanceSheetService = void 0;
const TrialBalanceSheet_1 = require("./TrialBalanceSheet");
const TrialBalanceSheetRepository_1 = require("./TrialBalanceSheetRepository");
const TrialBalanceSheetMeta_1 = require("./TrialBalanceSheetMeta");
const _utils_1 = require("./_utils");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../../common/events/events");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let TrialBalanceSheetService = class TrialBalanceSheetService {
    constructor(trialBalanceSheetMetaService, eventPublisher, trialBalanceSheetRepository, tenancyContext) {
        this.trialBalanceSheetMetaService = trialBalanceSheetMetaService;
        this.eventPublisher = eventPublisher;
        this.trialBalanceSheetRepository = trialBalanceSheetRepository;
        this.tenancyContext = tenancyContext;
    }
    async trialBalanceSheet(query) {
        const filter = {
            ...(0, _utils_1.getTrialBalanceSheetDefaultQuery)(),
            ...query,
        };
        this.trialBalanceSheetRepository.setQuery(filter);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        await this.trialBalanceSheetRepository.asyncInitialize();
        const meta = await this.trialBalanceSheetMetaService.meta(filter);
        const trialBalanceInstance = new TrialBalanceSheet_1.TrialBalanceSheet(filter, this.trialBalanceSheetRepository, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        const trialBalanceSheetData = trialBalanceInstance.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onTrialBalanceSheetView, {
            query,
        });
        return {
            data: trialBalanceSheetData,
            query: filter,
            meta,
        };
    }
};
exports.TrialBalanceSheetService = TrialBalanceSheetService;
exports.TrialBalanceSheetService = TrialBalanceSheetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TrialBalanceSheetMeta_1.TrialBalanceSheetMeta,
        event_emitter_1.EventEmitter2,
        TrialBalanceSheetRepository_1.TrialBalanceSheetRepository,
        TenancyContext_service_1.TenancyContext])
], TrialBalanceSheetService);
//# sourceMappingURL=TrialBalanceSheetInjectable.js.map