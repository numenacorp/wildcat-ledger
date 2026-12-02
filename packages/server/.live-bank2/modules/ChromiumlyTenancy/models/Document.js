"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Document = void 0;
const Model_1 = require("../../../models/Model");
class Document extends Model_1.BaseModel {
    static get tableName() {
        return 'documents';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
}
exports.Document = Document;
//# sourceMappingURL=Document.js.map