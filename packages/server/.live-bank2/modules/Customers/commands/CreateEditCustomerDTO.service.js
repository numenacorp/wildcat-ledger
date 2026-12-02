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
exports.CreateEditCustomerDTO = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Contacts_types_1 = require("../../Contacts/types/Contacts.types");
let CreateEditCustomerDTO = class CreateEditCustomerDTO {
    constructor(tenancyContext) {
        this.tenancyContext = tenancyContext;
        this.transformCommonDTO = (customerDTO) => {
            const { code, ...rest } = customerDTO;
            return {
                ...(0, lodash_1.omit)(rest, ['customerType']),
                contactType: customerDTO.customerType,
                ...(typeof code === 'string'
                    ? { code: code.trim() ? code.trim() : null }
                    : {}),
            };
        };
        this.transformCreateDTO = async (customerDTO) => {
            const commonDTO = this.transformCommonDTO(customerDTO);
            const tenantMeta = await this.tenancyContext.getTenant(true);
            return {
                ...commonDTO,
                currencyCode: customerDTO.currencyCode || tenantMeta?.metadata?.baseCurrency,
                active: (0, lodash_1.defaultTo)(customerDTO.active, true),
                contactService: Contacts_types_1.ContactService.Customer,
                ...(!(0, lodash_1.isEmpty)(customerDTO.openingBalanceAt)
                    ? {
                        openingBalanceAt: moment(customerDTO?.openingBalanceAt).toMySqlDateTime(),
                    }
                    : {}),
                openingBalanceExchangeRate: (0, lodash_1.defaultTo)(customerDTO.openingBalanceExchangeRate, 1),
            };
        };
        this.transformEditDTO = (customerDTO) => {
            const commonDTO = this.transformCommonDTO(customerDTO);
            return {
                ...commonDTO,
            };
        };
    }
};
exports.CreateEditCustomerDTO = CreateEditCustomerDTO;
exports.CreateEditCustomerDTO = CreateEditCustomerDTO = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext])
], CreateEditCustomerDTO);
//# sourceMappingURL=CreateEditCustomerDTO.service.js.map