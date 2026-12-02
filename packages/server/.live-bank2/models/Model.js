"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseModel = exports.BaseQueryBuilder = exports.PaginationQueryBuilder = void 0;
const objection_1 = require("objection");
const ModelHasRelations_exception_1 = require("../common/exceptions/ModelHasRelations.exception");
const withDateSessionMixin_1 = require("./withDateSessionMixin");
class PaginationQueryBuilder extends objection_1.QueryBuilder {
    pagination(page, pageSize) {
        const query = super.page(page, pageSize);
        return query.runAfter(({ results, total }) => {
            return {
                results,
                pagination: {
                    total,
                    page: page + 1,
                    pageSize,
                },
            };
        });
    }
    async deleteIfNoRelations({ type, message, } = {}) {
        const relationMappings = this.modelClass().relationMappings;
        const relationNames = Object.keys(relationMappings || {});
        if (relationNames.length === 0) {
            return this.delete();
        }
        const dependentRelationNames = relationNames.filter((name) => {
            const relation = relationMappings[name];
            return (relation &&
                (relation.relation === objection_1.Model.HasManyRelation ||
                    relation.relation === objection_1.Model.ManyToManyRelation));
        });
        if (dependentRelationNames.length === 0) {
            return this.delete();
        }
        const recordQuery = this.clone();
        dependentRelationNames.forEach((relationName) => {
            recordQuery.withGraphFetched(relationName);
        });
        const record = await recordQuery;
        const hasRelations = dependentRelationNames.some((name) => {
            const val = record[name];
            return Array.isArray(val) ? val.length > 0 : val != null;
        });
        if (!hasRelations) {
            return this.clone().delete();
        }
        else {
            throw new ModelHasRelations_exception_1.ModelHasRelationsError(type, message);
        }
    }
}
exports.PaginationQueryBuilder = PaginationQueryBuilder;
class BaseQueryBuilder extends PaginationQueryBuilder {
    changeAmount(whereAttributes, attribute, amount) {
        const changeMethod = amount > 0 ? 'increment' : 'decrement';
        return this.where(whereAttributes)[changeMethod](attribute, Math.abs(amount));
    }
}
exports.BaseQueryBuilder = BaseQueryBuilder;
class BaseModel extends (0, objection_1.mixin)(objection_1.Model, [withDateSessionMixin_1.withDateSessionMixin]) {
}
exports.BaseModel = BaseModel;
BaseModel.QueryBuilder = BaseQueryBuilder;
//# sourceMappingURL=Model.js.map