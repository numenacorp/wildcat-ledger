"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingCategoryOption = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class TrackingCategoryOption extends Model_1.BaseModel {
    static get tableName() {
        return 'tracking_category_options';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { TrackingCategory } = require('./TrackingCategory');
        return {
            category: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategory,
                join: {
                    from: 'tracking_category_options.categoryId',
                    to: 'tracking_categories.id',
                },
            },
        };
    }
}
exports.TrackingCategoryOption = TrackingCategoryOption;
//# sourceMappingURL=TrackingCategoryOption.js.map