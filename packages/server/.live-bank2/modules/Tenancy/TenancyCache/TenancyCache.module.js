"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var TenancyCacheModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenancyCacheModule = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
let TenancyCacheModule = TenancyCacheModule_1 = class TenancyCacheModule {
    static register(_config) {
        return {
            module: TenancyCacheModule_1,
            imports: [cache_manager_1.CacheModule.register({})],
        };
    }
};
exports.TenancyCacheModule = TenancyCacheModule;
exports.TenancyCacheModule = TenancyCacheModule = TenancyCacheModule_1 = __decorate([
    (0, common_1.Module)({})
], TenancyCacheModule);
//# sourceMappingURL=TenancyCache.module.js.map