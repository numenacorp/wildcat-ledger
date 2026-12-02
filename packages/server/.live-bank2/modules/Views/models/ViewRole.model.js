"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViewRole = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class ViewRole extends Model_1.BaseModel {
    static get virtualAttributes() {
        return ['comparators'];
    }
    static get comparators() {
        return ['equals', 'not_equal', 'contains', 'not_contain'];
    }
    static get tableName() {
        return 'view_roles';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const View = require('./View.model');
        return {
            view: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: View.default,
                join: {
                    from: 'view_roles.viewId',
                    to: 'views.id',
                },
            },
        };
    }
}
exports.ViewRole = ViewRole;
//# sourceMappingURL=ViewRole.model.js.map