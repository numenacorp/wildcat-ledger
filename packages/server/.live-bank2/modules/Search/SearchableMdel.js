"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchableModel = void 0;
const SearchableModel = (Model) => class extends Model {
    static get searchable() {
        throw true;
    }
};
exports.SearchableModel = SearchableModel;
//# sourceMappingURL=SearchableMdel.js.map