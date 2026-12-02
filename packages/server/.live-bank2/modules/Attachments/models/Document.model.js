"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentModel = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class DocumentModel extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'documents';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
}
exports.DocumentModel = DocumentModel;
//# sourceMappingURL=Document.model.js.map