"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViewColumn = void 0;
const Model_1 = require("../../../models/Model");
class ViewColumn extends Model_1.BaseModel {
    static get tableName() {
        return 'view_has_columns';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        return {};
    }
}
exports.ViewColumn = ViewColumn;
//# sourceMappingURL=ViewColumn.model.js.map