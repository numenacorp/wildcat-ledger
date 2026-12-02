"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportResourceApplication = void 0;
const ImportFileUpload_1 = require("./ImportFileUpload");
const ImportFileMapping_1 = require("./ImportFileMapping");
const ImportFileProcess_1 = require("./ImportFileProcess");
const ImportFilePreview_1 = require("./ImportFilePreview");
const ImportSample_1 = require("./ImportSample");
const ImportFileMeta_1 = require("./ImportFileMeta");
const ImportFileProcessCommit_1 = require("./ImportFileProcessCommit");
const common_1 = require("@nestjs/common");
let ImportResourceApplication = class ImportResourceApplication {
    constructor(importFileService, importMappingService, importProcessService, ImportFilePreviewService, importSampleService, importMetaService, importProcessCommit) {
        this.importFileService = importFileService;
        this.importMappingService = importMappingService;
        this.importProcessService = importProcessService;
        this.ImportFilePreviewService = ImportFilePreviewService;
        this.importSampleService = importSampleService;
        this.importMetaService = importMetaService;
        this.importProcessCommit = importProcessCommit;
    }
    async import(resource, filename, params) {
        return this.importFileService.import(resource, filename, params);
    }
    async mapping(importId, maps) {
        return this.importMappingService.mapping(importId, maps);
    }
    async preview(importId) {
        return this.ImportFilePreviewService.preview(importId);
    }
    async process(importId) {
        return this.importProcessCommit.commit(importId);
    }
    importMeta(importId) {
        return this.importMetaService.getImportMeta(importId);
    }
    sample(resource, format = 'csv') {
        return this.importSampleService.sample(resource, format);
    }
};
exports.ImportResourceApplication = ImportResourceApplication;
exports.ImportResourceApplication = ImportResourceApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ImportFileUpload_1.ImportFileUploadService,
        ImportFileMapping_1.ImportFileMapping,
        ImportFileProcess_1.ImportFileProcess,
        ImportFilePreview_1.ImportFilePreview,
        ImportSample_1.ImportSampleService,
        ImportFileMeta_1.ImportFileMeta,
        ImportFileProcessCommit_1.ImportFileProcessCommit])
], ImportResourceApplication);
//# sourceMappingURL=ImportResourceApplication.js.map