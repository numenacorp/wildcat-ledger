"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailTenancyModule = void 0;
const common_1 = require("@nestjs/common");
const MailTenancy_service_1 = require("./MailTenancy.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let MailTenancyModule = class MailTenancyModule {
};
exports.MailTenancyModule = MailTenancyModule;
exports.MailTenancyModule = MailTenancyModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule],
        providers: [MailTenancy_service_1.MailTenancy],
        exports: [MailTenancy_service_1.MailTenancy],
    })
], MailTenancyModule);
//# sourceMappingURL=MailTenancy.module.js.map