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
exports.CommandOrganizationValidators = void 0;
const ServiceError_1 = require("../../Items/ServiceError");
const OrganizationBaseCurrencyLocking_service_1 = require("../Organization/OrganizationBaseCurrencyLocking.service");
const common_1 = require("@nestjs/common");
const Organization_constants_1 = require("../Organization.constants");
let CommandOrganizationValidators = class CommandOrganizationValidators {
    constructor(baseCurrencyMutateLocking) {
        this.baseCurrencyMutateLocking = baseCurrencyMutateLocking;
    }
    async validateMutateBaseCurrency(tenant, newBaseCurrency, oldBaseCurrency) {
        if (tenant.isReady && newBaseCurrency !== oldBaseCurrency) {
            const isLocked = await this.baseCurrencyMutateLocking.isBaseCurrencyMutateLocked();
            if (isLocked) {
                throw new ServiceError_1.ServiceError(Organization_constants_1.ERRORS.BASE_CURRENCY_MUTATE_LOCKED);
            }
        }
    }
};
exports.CommandOrganizationValidators = CommandOrganizationValidators;
exports.CommandOrganizationValidators = CommandOrganizationValidators = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [OrganizationBaseCurrencyLocking_service_1.OrganizationBaseCurrencyLocking])
], CommandOrganizationValidators);
//# sourceMappingURL=CommandOrganizationValidators.service.js.map