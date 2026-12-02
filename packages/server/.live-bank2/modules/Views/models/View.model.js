"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.View = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class View extends Model_1.BaseModel {
    static get tableName() {
        return 'views';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get modifiers() {
        return {
            allMetadata(query) {
                query.withGraphFetched('roles.field');
                query.withGraphFetched('columns');
            },
            specificOrFavourite(query, viewId) {
                if (viewId) {
                    query.where('id', viewId);
                }
                else {
                    query.where('favourite', true);
                }
                return query;
            },
        };
    }
    static get relationMappings() {
        const { ViewColumn } = require('./ViewColumn.model');
        const { ViewRole } = require('./ViewRole.model');
        return {
            columns: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ViewColumn.default,
                join: {
                    from: 'views.id',
                    to: 'view_has_columns.viewId',
                },
            },
            roles: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ViewRole.default,
                join: {
                    from: 'views.id',
                    to: 'view_roles.viewId',
                },
            },
        };
    }
}
exports.View = View;
//# sourceMappingURL=View.model.js.map