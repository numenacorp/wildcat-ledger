"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentLink = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class DocumentLink extends Model_1.BaseModel {
    static get tableName() {
        return 'document_links';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { Document } = require('./Document');
        return {
            document: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: Document,
                join: {
                    from: 'document_links.documentId',
                    to: 'documents.id',
                },
            },
        };
    }
}
exports.DocumentLink = DocumentLink;
//# sourceMappingURL=DocumentLink.js.map