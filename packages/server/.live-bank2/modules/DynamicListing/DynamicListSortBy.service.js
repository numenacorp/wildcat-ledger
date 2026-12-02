"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicListSortBy = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("./constants");
const DynamicFilter_1 = require("./DynamicFilter");
const ServiceError_1 = require("../Items/ServiceError");
const DynamicFilterAbstractor_1 = require("./DynamicFilter/DynamicFilterAbstractor");
let DynamicListSortBy = class DynamicListSortBy extends DynamicFilterAbstractor_1.DynamicFilterAbstractor {
    dynamicSortBy(model, columnSortBy, sortOrder) {
        this.validateSortColumnExistance(model, columnSortBy);
        return new DynamicFilter_1.DynamicFilterSortBy(columnSortBy, sortOrder);
    }
    validateSortColumnExistance(model, columnSortBy) {
        const field = model.getField(columnSortBy);
        if (!field) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SORT_COLUMN_NOT_FOUND);
        }
    }
};
exports.DynamicListSortBy = DynamicListSortBy;
exports.DynamicListSortBy = DynamicListSortBy = __decorate([
    (0, common_1.Injectable)()
], DynamicListSortBy);
//# sourceMappingURL=DynamicListSortBy.service.js.map