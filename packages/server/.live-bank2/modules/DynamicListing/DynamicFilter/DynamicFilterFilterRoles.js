"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterFilterRoles = void 0;
const DynamicFilterRoleAbstractor_1 = require("./DynamicFilterRoleAbstractor");
class DynamicFilterFilterRoles extends DynamicFilterRoleAbstractor_1.DynamicFilterRoleAbstractor {
    onInitialize() {
        super.onInitialize();
        this.setFilterRolesRelations();
    }
    buildLogicExpression() {
        let expression = '';
        this.filterRoles.forEach((role, index) => {
            expression +=
                index === 0 ? `${role.index} ` : `${role.condition} ${role.index} `;
        });
        return expression.trim();
    }
    buildQuery() {
        const logicExpression = this.buildLogicExpression();
        return (builder) => {
            this.buildFilterQuery(this.model, this.filterRoles, logicExpression)(builder);
        };
    }
    setFilterRolesRelations() {
        this.filterRoles.forEach((relationRole) => {
            this.setRelationIfRelationField(relationRole.fieldKey);
        });
    }
}
exports.DynamicFilterFilterRoles = DynamicFilterFilterRoles;
//# sourceMappingURL=DynamicFilterFilterRoles.js.map