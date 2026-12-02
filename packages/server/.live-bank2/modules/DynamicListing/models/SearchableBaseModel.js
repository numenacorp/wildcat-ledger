"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchableBaseModelMixin = void 0;
const SearchableBaseModelMixin = (Model) => class SearchableBaseModel extends Model {
    static get searchable() {
        throw true;
    }
    static get searchRoles() {
        return [];
    }
};
exports.SearchableBaseModelMixin = SearchableBaseModelMixin;
//# sourceMappingURL=SearchableBaseModel.js.map