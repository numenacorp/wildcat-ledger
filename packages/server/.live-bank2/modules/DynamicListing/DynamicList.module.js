"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicListModule = void 0;
const common_1 = require("@nestjs/common");
const DynamicList_service_1 = require("./DynamicList.service");
const DynamicListCustomView_service_1 = require("./DynamicListCustomView.service");
const DynamicListSortBy_service_1 = require("./DynamicListSortBy.service");
const DynamicListSearch_service_1 = require("./DynamicListSearch.service");
const DynamicListFilterRoles_service_1 = require("./DynamicListFilterRoles.service");
let DynamicListModule = class DynamicListModule {
};
exports.DynamicListModule = DynamicListModule;
exports.DynamicListModule = DynamicListModule = __decorate([
    (0, common_1.Module)({
        providers: [
            DynamicList_service_1.DynamicListService,
            DynamicListCustomView_service_1.DynamicListCustomView,
            DynamicListSortBy_service_1.DynamicListSortBy,
            DynamicListSearch_service_1.DynamicListSearch,
            DynamicListFilterRoles_service_1.DynamicListFilterRoles,
        ],
        exports: [DynamicList_service_1.DynamicListService],
    })
], DynamicListModule);
//# sourceMappingURL=DynamicList.module.js.map