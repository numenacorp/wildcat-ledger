"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantMetadata = void 0;
const Model_1 = require("../../../models/Model");
const address_text_format_1 = require("../../../utils/address-text-format");
const utils_1 = require("@bigcapital/utils");
class TenantMetadata extends Model_1.BaseModel {
    static get jsonSchema() {
        return {
            type: 'object',
            required: ['tenantId', 'name', 'baseCurrency'],
            properties: {
                tenantId: { type: 'integer' },
                name: { type: 'string', maxLength: 255 },
                industry: { type: 'string', maxLength: 255 },
                location: { type: 'string', maxLength: 255 },
                baseCurrency: { type: 'string', maxLength: 3 },
                language: { type: 'string', maxLength: 255 },
                timezone: { type: 'string', maxLength: 255 },
                dateFormat: { type: 'string', maxLength: 255 },
                fiscalYear: { type: 'string', maxLength: 255 },
                primaryColor: { type: 'string', maxLength: 7 },
                logoKey: { type: 'string', maxLength: 255 },
                address: { type: 'object' },
            },
        };
    }
    get timestamps() {
        return [];
    }
    static get virtualAttributes() {
        return ['logoUri'];
    }
    get addressTextFormatted() {
        const addressCountry = (0, utils_1.findByIsoCountryCode)(this.location);
        return (0, address_text_format_1.organizationAddressTextFormat)(address_text_format_1.defaultOrganizationAddressFormat, {
            organizationName: this.name,
            address1: this.address?.address1,
            address2: this.address?.address2,
            state: this.address?.stateProvince,
            city: this.address?.city,
            postalCode: this.address?.postalCode,
            phone: this.address?.phone,
            country: addressCountry?.name ?? '',
        });
    }
}
exports.TenantMetadata = TenantMetadata;
TenantMetadata.tableName = 'tenants_metadata';
//# sourceMappingURL=TenantMetadataModel.js.map