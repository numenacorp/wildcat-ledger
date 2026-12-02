"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantDBManagerModule = void 0;
const common_1 = require("@nestjs/common");
const TenantsManager_1 = require("./TenantsManager");
const TenantDBManager_1 = require("./TenantDBManager");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let TenantDBManagerModule = class TenantDBManagerModule {
};
exports.TenantDBManagerModule = TenantDBManagerModule;
exports.TenantDBManagerModule = TenantDBManagerModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule],
        providers: [TenantsManager_1.TenantsManagerService, TenantDBManager_1.TenantDBManager],
        exports: [TenantsManager_1.TenantsManagerService, TenantDBManager_1.TenantDBManager],
    })
], TenantDBManagerModule);
//# sourceMappingURL=TenantDBManager.module.js.map