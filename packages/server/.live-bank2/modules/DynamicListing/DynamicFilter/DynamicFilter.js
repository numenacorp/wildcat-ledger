"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilter = void 0;
const lodash_1 = require("lodash");
const DynamicFilterAbstractor_1 = require("./DynamicFilterAbstractor");
class DynamicFilter extends DynamicFilterAbstractor_1.DynamicFilterAbstractor {
    constructor(model) {
        super();
        this.setFilter = (dynamicFilter) => {
            dynamicFilter.setModel(this.model);
            dynamicFilter.onInitialize();
            this.dynamicFilters.push(dynamicFilter);
        };
        this.dynamicFiltersBuildQuery = () => {
            return this.dynamicFilters.map((filter) => {
                return filter.buildQuery();
            });
        };
        this.dynamicFilterTableColumns = () => {
            const localFilterRoles = [];
            this.dynamicFilters.forEach((dynamicFilter) => {
                const { filterRoles } = dynamicFilter;
                localFilterRoles.push(...(Array.isArray(filterRoles) ? filterRoles : [filterRoles]));
            });
            return localFilterRoles;
        };
        this.buildQuery = () => {
            const buildersCallbacks = this.dynamicFiltersBuildQuery();
            const _tableColumns = this.dynamicFilterTableColumns();
            return (builder) => {
                buildersCallbacks.forEach((builderCallback) => {
                    builderCallback(builder);
                });
                this.buildFilterRolesJoins(builder);
            };
        };
        this.getResponseMeta = () => {
            const responseMeta = {};
            this.dynamicFilters.forEach((filter) => {
                const filterMeta = filter.getResponseMeta();
                (0, lodash_1.forEach)(filterMeta, (value, key) => {
                    responseMeta[key] = value;
                });
            });
            return responseMeta;
        };
        this.model = model;
        this.dynamicFilters = [];
    }
}
exports.DynamicFilter = DynamicFilter;
//# sourceMappingURL=DynamicFilter.js.map