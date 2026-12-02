"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomViewBaseModelMixin = void 0;
const CustomViewBaseModelMixin = (Model) => class CustomViewBaseModel extends Model {
    static get defaultViews() {
        return [];
    }
    static getDefaultViewBySlug(viewSlug) {
        return this.defaultViews.find((view) => view.slug === viewSlug) || null;
    }
    static getDefaultViews() {
        return this.defaultViews;
    }
};
exports.CustomViewBaseModelMixin = CustomViewBaseModelMixin;
//# sourceMappingURL=CustomViewBaseModel.js.map