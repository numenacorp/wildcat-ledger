"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterAdvancedFilter = void 0;
const DynamicFilterFilterRoles_1 = require("./DynamicFilterFilterRoles");
class DynamicFilterAdvancedFilter extends DynamicFilterFilterRoles_1.DynamicFilterFilterRoles {
    constructor(filterRoles) {
        super();
        this.filterRoles = filterRoles;
        this.setResponseMeta();
    }
    setResponseMeta() {
        this.responseMeta = {
            filterRoles: this.filterRoles,
        };
    }
}
exports.DynamicFilterAdvancedFilter = DynamicFilterAdvancedFilter;
//# sourceMappingURL=DynamicFilterAdvancedFilter.js.map