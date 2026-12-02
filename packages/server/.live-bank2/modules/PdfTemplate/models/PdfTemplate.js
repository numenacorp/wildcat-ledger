"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfTemplateModel = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class PdfTemplateModel extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'pdf_templates';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get jsonSchema() {
        return {
            type: 'object',
            properties: {
                id: { type: 'integer' },
                templateName: { type: 'string' },
                attributes: { type: 'object' },
            },
        };
    }
    static get modifiers() {
        return {
            default(query) {
                query.where('default', true);
            },
        };
    }
    static get virtualAttributes() {
        return ['companyLogoUri'];
    }
    static get relationMappings() {
        return {};
    }
}
exports.PdfTemplateModel = PdfTemplateModel;
//# sourceMappingURL=PdfTemplate.js.map