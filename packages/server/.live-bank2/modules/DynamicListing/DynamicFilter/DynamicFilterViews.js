"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterViews = void 0;
const lodash_1 = require("lodash");
const DynamicFilterRoleAbstractor_1 = require("./DynamicFilterRoleAbstractor");
class DynamicFilterViews extends DynamicFilterRoleAbstractor_1.DynamicFilterRoleAbstractor {
    constructor(view) {
        super();
        this.viewColumns = [];
        this.viewSlug = view.slug;
        this.filterRoles = view.roles;
        this.viewColumns = view.columns;
        this.logicExpression = view.rolesLogicExpression
            .replace('AND', '&&')
            .replace('OR', '||');
        this.setResponseMeta();
    }
    buildQuery() {
        return (builder) => {
            this.buildFilterQuery(this.model, this.filterRoles, this.logicExpression)(builder);
        };
    }
    setResponseMeta() {
        this.responseMeta = {
            view: {
                logicExpression: this.logicExpression,
                filterRoles: this.filterRoles.map((filterRole) => ({
                    ...(0, lodash_1.omit)(filterRole, ['id', 'viewId']),
                })),
                viewSlug: this.viewSlug,
                viewColumns: this.viewColumns,
            },
        };
    }
}
exports.DynamicFilterViews = DynamicFilterViews;
//# sourceMappingURL=DynamicFilterViews.js.map