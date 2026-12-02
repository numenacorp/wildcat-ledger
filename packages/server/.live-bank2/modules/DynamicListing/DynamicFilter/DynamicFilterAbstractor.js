"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterAbstractor = void 0;
class DynamicFilterAbstractor {
    constructor() {
        this.getTableFromRelationColumn = (column) => {
            const splitedColumn = column.split('.');
            return splitedColumn.length > 0 ? splitedColumn[0] : '';
        };
        this.buildFilterRolesJoins = (builder) => {
            this.dynamicFilters.forEach((dynamicFilter) => {
                const relationsFields = dynamicFilter.relationFields;
                this.buildFieldsJoinQueries(builder, relationsFields);
            });
        };
        this.buildFieldsJoinQueries = (builder, fieldsRelations) => {
            fieldsRelations.forEach((fieldRelation) => {
                const relation = this.model.relationMappings[fieldRelation];
                if (relation) {
                    const splitToRelation = relation.join.to.split('.');
                    const relationTable = splitToRelation[0] || '';
                    builder.join(relationTable, relation.join.from, '=', relation.join.to);
                }
            });
        };
    }
    getModel() {
        return this.model;
    }
}
exports.DynamicFilterAbstractor = DynamicFilterAbstractor;
//# sourceMappingURL=DynamicFilterAbstractor.js.map