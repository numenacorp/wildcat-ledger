"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentLinkModel = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const objection_1 = require("objection");
class DocumentLinkModel extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'document_links';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { DocumentModel } = require('./Document.model');
        return {
            document: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: DocumentModel,
                join: {
                    from: 'document_links.documentId',
                    to: 'documents.id',
                },
            },
        };
    }
}
exports.DocumentLinkModel = DocumentLinkModel;
//# sourceMappingURL=DocumentLink.model.js.map