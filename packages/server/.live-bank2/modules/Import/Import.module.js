"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportModule = void 0;
const common_1 = require("@nestjs/common");
const ImportALS_1 = require("./ImportALS");
const ImportSample_1 = require("./ImportSample");
const ImportResourceApplication_1 = require("./ImportResourceApplication");
const ImportRemoveExpiredFiles_1 = require("./ImportRemoveExpiredFiles");
const ImportFileUpload_1 = require("./ImportFileUpload");
const ImportFileProcessCommit_1 = require("./ImportFileProcessCommit");
const ImportFileProcess_1 = require("./ImportFileProcess");
const ImportFilePreview_1 = require("./ImportFilePreview");
const ImportFileMeta_1 = require("./ImportFileMeta");
const ImportFileMapping_1 = require("./ImportFileMapping");
const ImportFileDataValidator_1 = require("./ImportFileDataValidator");
const ImportFileDataTransformer_1 = require("./ImportFileDataTransformer");
const ImportFileCommon_1 = require("./ImportFileCommon");
const Resource_module_1 = require("../Resource/Resource.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const Import_controller_1 = require("./Import.controller");
const ImportableRegistry_1 = require("./ImportableRegistry");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const Import_1 = require("./models/Import");
const ImportDeleteExpiredFilesJob_1 = require("./jobs/ImportDeleteExpiredFilesJob");
const models = [(0, SystemModels_module_1.InjectSystemModel)(Import_1.ImportModel)];
let ImportModule = class ImportModule {
};
exports.ImportModule = ImportModule;
exports.ImportModule = ImportModule = __decorate([
    (0, common_1.Module)({
        imports: [Resource_module_1.ResourceModule, Tenancy_module_1.TenancyModule, Accounts_module_1.AccountsModule],
        providers: [
            ...models,
            ImportALS_1.ImportAls,
            ImportSample_1.ImportSampleService,
            ImportResourceApplication_1.ImportResourceApplication,
            ImportRemoveExpiredFiles_1.ImportDeleteExpiredFiles,
            ImportFileUpload_1.ImportFileUploadService,
            ImportFileProcessCommit_1.ImportFileProcessCommit,
            ImportFileProcess_1.ImportFileProcess,
            ImportFilePreview_1.ImportFilePreview,
            ImportFileMeta_1.ImportFileMeta,
            ImportFileMapping_1.ImportFileMapping,
            ImportFileDataValidator_1.ImportFileDataValidator,
            ImportFileDataTransformer_1.ImportFileDataTransformer,
            ImportFileCommon_1.ImportFileCommon,
            ImportableRegistry_1.ImportableRegistry,
            ImportDeleteExpiredFilesJob_1.ImportDeleteExpiredFilesJobs,
        ],
        controllers: [Import_controller_1.ImportController],
        exports: [ImportALS_1.ImportAls, ...models],
    })
], ImportModule);
//# sourceMappingURL=Import.module.js.map