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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportController = void 0;
const platform_express_1 = require("@nestjs/platform-express");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ImportResourceApplication_1 = require("./ImportResourceApplication");
const ImportMulter_utils_1 = require("./ImportMulter.utils");
const parse_json_1 = require("../../utils/parse-json");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const ImportFileUploadResponse_dto_1 = require("./ImportFileUploadResponse.dto");
let ImportController = class ImportController {
    constructor(importResourceApp) {
        this.importResourceApp = importResourceApp;
    }
    async fileUpload(file, resource, rawParams) {
        const params = (0, lodash_1.defaultTo)((0, parse_json_1.parseJsonSafe)(rawParams), {});
        return this.importResourceApp.import(resource, file.filename, params);
    }
    async mapping(importId, mapping) {
        return this.importResourceApp.mapping(importId, mapping);
    }
    async preview(importId) {
        return this.importResourceApp.preview(importId);
    }
    async import(importId) {
        return this.importResourceApp.process(importId);
    }
    async downloadImportSample(resource, format) {
        return this.importResourceApp.sample(resource, format);
    }
    async getImportFileMeta(importId) {
        return this.importResourceApp.importMeta(importId);
    }
};
exports.ImportController = ImportController;
__decorate([
    (0, common_1.Post)('/file'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Upload import file' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary' },
                resource: { type: 'string' },
                params: { type: 'string', description: 'Optional JSON-encoded params' },
            },
            required: ['file', 'resource'],
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'File uploaded successfully',
        type: ImportFileUploadResponse_dto_1.ImportFileUploadResponseDto,
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', ImportMulter_utils_1.uploadImportFileMulterOptions)),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)('resource')),
    __param(2, (0, common_1.Body)('params')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "fileUpload", null);
__decorate([
    (0, common_1.Post)('/:import_id/mapping'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Map import columns' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Mapping successful' }),
    __param(0, (0, common_1.Param)('import_id')),
    __param(1, (0, common_1.Body)('mapping')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "mapping", null);
__decorate([
    (0, common_1.Get)('/:import_id/preview'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Preview import data' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Preview data' }),
    __param(0, (0, common_1.Param)('import_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "preview", null);
__decorate([
    (0, common_1.Post)('/:import_id/import'),
    (0, swagger_1.ApiOperation)({ summary: 'Process import' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Import processed successfully' }),
    __param(0, (0, common_1.Param)('import_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "import", null);
__decorate([
    (0, common_1.Get)('/sample'),
    (0, swagger_1.ApiOperation)({ summary: 'Get import sample' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sample sheet file (csv or xlsx)',
        content: {
            'application/octet-stream': {
                schema: { type: 'string', format: 'binary' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('resource')),
    __param(1, (0, common_1.Query)('format')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "downloadImportSample", null);
__decorate([
    (0, common_1.Get)('/:import_id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get import metadata' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Import metadata' }),
    __param(0, (0, common_1.Param)('import_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ImportController.prototype, "getImportFileMeta", null);
exports.ImportController = ImportController = __decorate([
    (0, common_1.Controller)('import'),
    (0, swagger_1.ApiTags)('Import'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [ImportResourceApplication_1.ImportResourceApplication])
], ImportController);
//# sourceMappingURL=Import.controller.js.map