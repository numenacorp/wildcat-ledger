"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterSortBy = void 0;
const constants_1 = require("./constants");
const DynamicFilterRoleAbstractor_1 = require("./DynamicFilterRoleAbstractor");
const sanitizeSortDirection_1 = require("./sanitizeSortDirection");
class DynamicFilterSortBy extends DynamicFilterRoleAbstractor_1.DynamicFilterRoleAbstractor {
    constructor(sortByFieldKey, sortDirection) {
        super();
        this.sortRole = {
            fieldKey: '',
            order: '',
        };
        this.getFieldComparatorColumn = (field) => {
            return field.fieldType === constants_1.FIELD_TYPE.RELATION
                ? this.getFieldComparatorRelationColumn(field)
                : `${this.tableName}.${field.column}`;
        };
        this.buildQuery = () => {
            const field = this.model.getField(this.sortRole.fieldKey);
            const comparatorColumn = this.getFieldComparatorColumn(field);
            const safeOrder = (0, sanitizeSortDirection_1.sanitizeSortDirection)(this.sortRole.order);
            if (typeof field.sortCustomQuery !== 'undefined') {
                return (builder) => {
                    field.sortCustomQuery(builder, { ...this.sortRole, order: safeOrder });
                };
            }
            return (builder) => {
                if (this.sortRole.fieldKey) {
                    builder.orderBy(`${comparatorColumn}`, safeOrder);
                }
            };
        };
        this.sortRole = {
            fieldKey: sortByFieldKey,
            order: sortDirection,
        };
    }
    onInitialize() {
        this.setRelationIfRelationField(this.sortRole.fieldKey);
    }
    getFieldComparatorRelationColumn(field) {
        const relation = this.model.relationMappings[field.relationKey];
        if (relation) {
            const relationModel = relation.modelClass;
            const relationField = relationModel.getField(field.relationEntityLabel);
            return `${relationModel.tableName}.${relationField.column}`;
        }
        return '';
    }
    getResponseMeta() {
        return {
            fieldKey: this.sortRole.fieldKey,
            order: this.sortRole.order,
        };
    }
}
exports.DynamicFilterSortBy = DynamicFilterSortBy;
//# sourceMappingURL=DynamicFilterSortBy.js.map