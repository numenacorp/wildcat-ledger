"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTransactionTrackingCategory = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class AccountTransactionTrackingCategory extends Model_1.BaseModel {
    static get tableName() {
        return 'account_transaction_tracking_categories';
    }
    static get idColumn() {
        return ['accountTransactionId', 'categoryId'];
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { TrackingCategory } = require('./TrackingCategory');
        const { TrackingCategoryOption } = require('./TrackingCategoryOption');
        return {
            category: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategory,
                join: {
                    from: 'account_transaction_tracking_categories.categoryId',
                    to: 'tracking_categories.id',
                },
            },
            option: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategoryOption,
                join: {
                    from: 'account_transaction_tracking_categories.optionId',
                    to: 'tracking_category_options.id',
                },
            },
        };
    }
}
exports.AccountTransactionTrackingCategory = AccountTransactionTrackingCategory;
//# sourceMappingURL=AccountTransactionTrackingCategory.js.map