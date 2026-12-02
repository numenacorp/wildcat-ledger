"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportModule = void 0;
const common_1 = require("@nestjs/common");
const Export_controller_1 = require("./Export.controller");
const ExportService_1 = require("./ExportService");
const ExportPdf_1 = require("./ExportPdf");
const ExportAls_1 = require("./ExportAls");
const ExportApplication_1 = require("./ExportApplication");
const Resource_module_1 = require("../Resource/Resource.module");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Import_1 = require("../Import/models/Import");
const ExportRegistery_1 = require("./ExportRegistery");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(Import_1.ImportModel)];
let ExportModule = class ExportModule {
};
exports.ExportModule = ExportModule;
exports.ExportModule = ExportModule = __decorate([
    (0, common_1.Module)({
        imports: [
            ...models,
            Resource_module_1.ResourceModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            Accounts_module_1.AccountsModule,
        ],
        providers: [
            ExportService_1.ExportResourceService,
            ExportPdf_1.ExportPdf,
            ExportAls_1.ExportAls,
            ExportApplication_1.ExportApplication,
            ExportRegistery_1.ExportableRegistry,
        ],
        exports: [...models],
        controllers: [Export_controller_1.ExportController],
    })
], ExportModule);
//# sourceMappingURL=Export.module.js.map