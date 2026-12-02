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
exports.CreateEditVendorDTOService = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Contacts_types_1 = require("../../Contacts/types/Contacts.types");
let CreateEditVendorDTOService = class CreateEditVendorDTOService {
    constructor(tenancyContext) {
        this.tenancyContext = tenancyContext;
        this.transformCommonDTO = (vendorDTO) => {
            const { code, ...rest } = vendorDTO;
            return {
                ...rest,
                ...(typeof code === 'string'
                    ? { code: code.trim() ? code.trim() : null }
                    : {}),
            };
        };
        this.transformCreateDTO = async (vendorDTO) => {
            const commonDTO = this.transformCommonDTO(vendorDTO);
            const tenant = await this.tenancyContext.getTenant(true);
            return {
                ...commonDTO,
                currencyCode: vendorDTO.currencyCode || tenant.metadata.baseCurrency,
                active: (0, lodash_1.defaultTo)(vendorDTO.active, true),
                contactService: Contacts_types_1.ContactService.Vendor,
                ...(!(0, lodash_1.isEmpty)(vendorDTO.openingBalanceAt)
                    ? {
                        openingBalanceAt: moment(vendorDTO?.openingBalanceAt).toMySqlDateTime(),
                    }
                    : {}),
                openingBalanceExchangeRate: (0, lodash_1.defaultTo)(vendorDTO.openingBalanceExchangeRate, 1),
            };
        };
        this.transformEditDTO = (vendorDTO) => {
            const commonDTO = this.transformCommonDTO(vendorDTO);
            return {
                ...commonDTO,
            };
        };
    }
};
exports.CreateEditVendorDTOService = CreateEditVendorDTOService;
exports.CreateEditVendorDTOService = CreateEditVendorDTOService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext])
], CreateEditVendorDTOService);
//# sourceMappingURL=CreateEditVendorDTO.js.map