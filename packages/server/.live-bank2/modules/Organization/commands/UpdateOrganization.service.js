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
exports.UpdateOrganizationService = void 0;
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const _utils_1 = require("../Organization/_utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const CommandOrganizationValidators_service_1 = require("./CommandOrganizationValidators.service");
const Tenant_repository_1 = require("../../System/repositories/Tenant.repository");
const common_1 = require("@nestjs/common");
let UpdateOrganizationService = class UpdateOrganizationService {
    constructor(tenancyContext, eventEmitter, commandOrganizationValidators, tenantRepository) {
        this.tenancyContext = tenancyContext;
        this.eventEmitter = eventEmitter;
        this.commandOrganizationValidators = commandOrganizationValidators;
        this.tenantRepository = tenantRepository;
    }
    async execute(organizationDTO) {
        const tenant = await this.tenancyContext.getTenant(true);
        (0, _utils_1.throwIfTenantNotExists)(tenant);
        if (organizationDTO.baseCurrency) {
            await this.commandOrganizationValidators.validateMutateBaseCurrency(tenant, organizationDTO.baseCurrency, tenant.metadata?.baseCurrency);
        }
        await this.tenantRepository.saveMetadata(tenant.id, organizationDTO);
        if (organizationDTO.baseCurrency !== tenant.metadata?.baseCurrency) {
            await this.eventEmitter.emitAsync(events_1.events.organization.baseCurrencyUpdated, {
                organizationDTO,
            });
        }
    }
};
exports.UpdateOrganizationService = UpdateOrganizationService;
exports.UpdateOrganizationService = UpdateOrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        event_emitter_1.EventEmitter2,
        CommandOrganizationValidators_service_1.CommandOrganizationValidators,
        Tenant_repository_1.TenantRepository])
], UpdateOrganizationService);
//# sourceMappingURL=UpdateOrganization.service.js.map