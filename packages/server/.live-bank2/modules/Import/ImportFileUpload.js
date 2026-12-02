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
exports.ImportFileUploadService = void 0;
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const ImportMulter_utils_1 = require("./ImportMulter.utils");
const ResourceService_1 = require("../Resource/ResourceService");
const ImportFileCommon_1 = require("./ImportFileCommon");
const ImportFileDataValidator_1 = require("./ImportFileDataValidator");
const sheet_utils_1 = require("./sheet_utils");
const Import_1 = require("./models/Import");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
let ImportFileUploadService = class ImportFileUploadService {
    constructor(resourceService, importFileCommon, importValidator, tenancyContext, importModel) {
        this.resourceService = resourceService;
        this.importFileCommon = importFileCommon;
        this.importValidator = importValidator;
        this.tenancyContext = tenancyContext;
        this.importModel = importModel;
    }
    async import(resourceName, filename, params) {
        try {
            return await this.importUnhandled(resourceName, filename, params);
        }
        catch (err) {
            (0, _utils_1.deleteImportFile)(filename);
            throw err;
        }
    }
    async importUnhandled(resourceName, filename, params) {
        const resource = (0, _utils_1.sanitizeResourceName)(resourceName);
        const resourceMeta = this.resourceService.getResourceMeta(resource);
        this.importValidator.validateResourceImportable(resourceMeta);
        const buffer = await (0, _utils_1.readImportFile)(filename);
        await (0, ImportMulter_utils_1.validateImportFileMagicBytes)(buffer);
        const [sheetData, sheetColumns] = (0, sheet_utils_1.parseSheetData)(buffer);
        const coumnsStringified = JSON.stringify(sheetColumns);
        (0, _utils_1.validateSheetEmpty)(sheetData);
        try {
            await this.importFileCommon.validateParamsSchema(resource, params);
            await this.importFileCommon.validateParams(resource, params);
        }
        catch (error) {
            throw error;
        }
        const _params = await this.importFileCommon.transformParams(resource, params);
        const paramsStringified = JSON.stringify(_params);
        const tenant = await this.tenancyContext.getTenant();
        const tenantId = tenant.id;
        const importFile = await this.importModel.query().insert({
            filename,
            resource,
            tenantId,
            importId: filename,
            columns: coumnsStringified,
            params: paramsStringified,
        });
        const resourceColumnsMap = await this.resourceService.getResourceFields2(resource);
        const resourceColumns = (0, _utils_1.getResourceColumns)(resourceColumnsMap);
        return {
            import: {
                importId: importFile.importId,
                resource: importFile.resource,
            },
            sheetColumns,
            resourceColumns,
        };
    }
};
exports.ImportFileUploadService = ImportFileUploadService;
exports.ImportFileUploadService = ImportFileUploadService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(Import_1.ImportModel.name)),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService,
        ImportFileCommon_1.ImportFileCommon,
        ImportFileDataValidator_1.ImportFileDataValidator,
        TenancyContext_service_1.TenancyContext, Object])
], ImportFileUploadService);
//# sourceMappingURL=ImportFileUpload.js.map