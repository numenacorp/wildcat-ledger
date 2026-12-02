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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventTrackerService = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const PostHog_constants_1 = require("./PostHog.constants");
let EventTrackerService = class EventTrackerService {
    constructor(tenancyContext, posthog) {
        this.tenancyContext = tenancyContext;
        this.posthog = posthog;
    }
    async trackEvent(event) {
        if (!this.posthog)
            return;
        const tenant = await this.tenancyContext.getTenant();
        const authorizedUser = await this.tenancyContext.getSystemUser();
        if (!tenant || !authorizedUser) {
            throw new Error('Tenant or authorized user not found');
        }
        const distinctId = `tenant-${tenant.id}-user-${authorizedUser.id}`;
        const properties = {
            ...event.properties,
            tenantId: tenant.id,
            userId: authorizedUser.id,
        };
        this.posthog.capture({
            ...event,
            distinctId,
            properties,
        });
    }
};
exports.EventTrackerService = EventTrackerService;
exports.EventTrackerService = EventTrackerService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PostHog_constants_1.POSTHOG_PROVIDER)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext, Object])
], EventTrackerService);
//# sourceMappingURL=EventTracker.service.js.map