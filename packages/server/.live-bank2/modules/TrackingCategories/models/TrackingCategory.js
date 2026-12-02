"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingCategory = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class TrackingCategory extends Model_1.BaseModel {
    static get tableName() {
        return 'tracking_categories';
    }
    static get jsonAttributes() {
        return ['modules'];
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { TrackingCategoryOption } = require('./TrackingCategoryOption');
        return {
            options: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: TrackingCategoryOption,
                join: {
                    from: 'tracking_categories.id',
                    to: 'tracking_category_options.categoryId',
                },
                filter(query) {
                    query.orderBy('name', 'asc');
                },
            },
        };
    }
}
exports.TrackingCategory = TrackingCategory;
//# sourceMappingURL=TrackingCategory.js.map