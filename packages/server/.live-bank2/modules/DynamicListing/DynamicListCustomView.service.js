"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicListCustomView = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("./constants");
const DynamicFilter_1 = require("./DynamicFilter");
const ServiceError_1 = require("../Items/ServiceError");
const DynamicListServiceAbstract_1 = require("./DynamicListServiceAbstract");
let DynamicListCustomView = class DynamicListCustomView extends DynamicListServiceAbstract_1.DynamicListServiceAbstract {
    constructor() {
        super(...arguments);
        this.dynamicListCustomView = async (dynamicFilter, customViewSlug) => {
            const model = dynamicFilter.getModel();
            const view = await this.getCustomViewOrThrowError(customViewSlug, model);
            return new DynamicFilter_1.DynamicFilterViews(view);
        };
    }
    async getCustomViewOrThrowError(viewSlug, model) {
        const defaultView = model.getDefaultViewBySlug(viewSlug);
        if (!defaultView) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.VIEW_NOT_FOUND);
        }
        return defaultView;
    }
};
exports.DynamicListCustomView = DynamicListCustomView;
exports.DynamicListCustomView = DynamicListCustomView = __decorate([
    (0, common_1.Injectable)()
], DynamicListCustomView);
//# sourceMappingURL=DynamicListCustomView.service.js.map