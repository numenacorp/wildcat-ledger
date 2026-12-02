"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterSearch = void 0;
const DynamicFilterFilterRoles_1 = require("./DynamicFilterFilterRoles");
class DynamicFilterSearch extends DynamicFilterFilterRoles_1.DynamicFilterFilterRoles {
    constructor(searchKeyword) {
        super();
        this.searchKeyword = searchKeyword;
    }
    onInitialize() {
        super.onInitialize();
        this.filterRoles = this.getModelSearchFilterRoles(this.searchKeyword);
    }
    getModelSearchFilterRoles(searchKeyword) {
        const model = this.getModel();
        return model.searchRoles.map((searchRole, index) => ({
            ...searchRole,
            value: searchKeyword,
            index: index + 1,
        }));
    }
    setResponseMeta() {
        this.responseMeta = {
            searchKeyword: this.searchKeyword,
        };
    }
    getResponseMeta() {
        return {
            searchKeyword: this.searchKeyword,
        };
    }
}
exports.DynamicFilterSearch = DynamicFilterSearch;
//# sourceMappingURL=DynamicFilterSearch.js.map