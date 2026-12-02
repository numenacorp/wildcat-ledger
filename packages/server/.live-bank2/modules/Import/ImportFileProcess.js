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
exports.ImportFileProcess = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const ImportFileCommon_1 = require("./ImportFileCommon");
const ImportFileDataTransformer_1 = require("./ImportFileDataTransformer");
const sheet_utils_1 = require("./sheet_utils");
const ResourceService_1 = require("../Resource/ResourceService");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../Items/ServiceError");
const Import_1 = require("./models/Import");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
let ImportFileProcess = class ImportFileProcess {
    constructor(resource, importCommon, importParser, uow, tenancyContext, importModel) {
        this.resource = resource;
        this.importCommon = importCommon;
        this.importParser = importParser;
        this.uow = uow;
        this.tenancyContext = tenancyContext;
        this.importModel = importModel;
    }
    async import(importId, trx) {
        const tenant = await this.tenancyContext.getTenant();
        const tenantId = tenant.id;
        const importFile = await this.importModel
            .query()
            .findOne('importId', importId)
            .where('tenantId', tenantId)
            .throwIfNotFound();
        if (!importFile.isMapped) {
            throw new ServiceError_1.ServiceError(_utils_1.ERRORS.IMPORT_FILE_NOT_MAPPED);
        }
        const buffer = await (0, _utils_1.readImportFile)(importFile.filename);
        const [sheetData, sheetColumns] = (0, sheet_utils_1.parseSheetData)(buffer);
        const resource = importFile.resource;
        const resourceFields = await this.resource.getResourceFields2(resource);
        const [successedImport, failedImport, allData] = await this.uow.withTransaction(async (trx) => {
            const parsedData = await this.importParser.parseSheetData(importFile, resourceFields, sheetData, trx);
            const [successedImport, failedImport] = await this.importCommon.import(importFile, parsedData, trx);
            return [successedImport, failedImport, parsedData];
        }, trx);
        const mapping = importFile.mappingParsed;
        const errors = (0, lodash_1.chain)(failedImport)
            .map((oper) => oper.error)
            .flatten()
            .value();
        const unmappedColumns = (0, _utils_1.getUnmappedSheetColumns)(sheetColumns, mapping);
        const totalCount = allData.length;
        const createdCount = successedImport.length;
        const errorsCount = failedImport.length;
        const skippedCount = errorsCount;
        return {
            resource,
            createdCount,
            skippedCount,
            totalCount,
            errorsCount,
            errors,
            unmappedColumns: unmappedColumns,
            unmappedColumnsCount: unmappedColumns.length,
        };
    }
};
exports.ImportFileProcess = ImportFileProcess;
exports.ImportFileProcess = ImportFileProcess = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(Import_1.ImportModel.name)),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService,
        ImportFileCommon_1.ImportFileCommon,
        ImportFileDataTransformer_1.ImportFileDataTransformer,
        UnitOfWork_service_1.UnitOfWork,
        TenancyContext_service_1.TenancyContext, Object])
], ImportFileProcess);
//# sourceMappingURL=ImportFileProcess.js.map