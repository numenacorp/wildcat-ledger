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
exports.ExportResourceService = void 0;
const common_1 = require("@nestjs/common");
const xlsx = require("xlsx");
const R = require("ramda");
const lodash_1 = require("lodash");
const _utils_1 = require("../Import/_utils");
const common_2 = require("./common");
const utils_1 = require("./utils");
const ExportPdf_1 = require("./ExportPdf");
const ExportAls_1 = require("./ExportAls");
const ServiceError_1 = require("../Items/ServiceError");
const ResourceService_1 = require("../Resource/ResourceService");
const ExportableModel_decorator_1 = require("./decorators/ExportableModel.decorator");
const core_1 = require("@nestjs/core");
const nestjs_i18n_1 = require("nestjs-i18n");
let ExportResourceService = class ExportResourceService {
    constructor(exportAls, exportPdf, resourceService, moduleRef, i18nService) {
        this.exportAls = exportAls;
        this.exportPdf = exportPdf;
        this.resourceService = resourceService;
        this.moduleRef = moduleRef;
        this.i18nService = i18nService;
    }
    async export(resourceName, format = common_2.ExportFormat.Csv) {
        return this.exportAls.run(() => this.exportAlsRun(resourceName, format));
    }
    async exportAlsRun(resourceName, format = common_2.ExportFormat.Csv) {
        const resource = (0, _utils_1.sanitizeResourceName)(resourceName);
        const resourceMeta = this.getResourceMeta(resource);
        const resourceColumns = await this.resourceService.getResourceColumns(resource);
        this.validateResourceMeta(resourceMeta);
        const data = await this.getExportableData(resource);
        const transformed = this.transformExportedData(resource, data);
        if (format === common_2.ExportFormat.Csv || format === common_2.ExportFormat.Xlsx) {
            const exportableColumns = this.getExportableColumns(resourceColumns);
            const workbook = this.createWorkbook(transformed, exportableColumns);
            return this.exportWorkbook(workbook, format);
        }
        else if (format === common_2.ExportFormat.Pdf) {
            const printableColumns = this.getPrintableColumns(resourceMeta);
            return this.exportPdf.pdf(printableColumns, transformed, resourceMeta?.print?.pageTitle);
        }
    }
    getResourceMeta(resource) {
        return this.resourceService.getResourceMeta(resource);
    }
    validateResourceMeta(resourceMeta) {
        if (!resourceMeta.exportable || !resourceMeta.columns) {
            throw new ServiceError_1.ServiceError(common_2.Errors.RESOURCE_NOT_EXPORTABLE);
        }
    }
    transformExportedData(resource, data) {
        const resourceMeta = this.getResourceMeta(resource);
        return R.when(R.always(Boolean(resourceMeta.exportFlattenOn)), (data) => (0, utils_1.flatDataCollections)(data, resourceMeta.exportFlattenOn), data);
    }
    async getExportableData(resource) {
        const exportable = (0, ExportableModel_decorator_1.getExportableService)(resource);
        const contextId = core_1.ContextIdFactory.create();
        const exportableInstance = await this.moduleRef.resolve(exportable, contextId, { strict: false });
        return exportableInstance.exportable({});
    }
    getExportableColumns(resourceColumns) {
        const processColumns = (columns, parent = '') => {
            return Object.entries(columns)
                .filter(([_key, value]) => value.exportable !== false)
                .flatMap(([key, value]) => {
                if (value.type === 'collection' && value.collectionOf === 'object') {
                    return processColumns(value.columns, key);
                }
                else {
                    const group = parent;
                    return [
                        {
                            name: this.i18nService.t(value.name, {
                                defaultValue: value.name,
                            }),
                            type: value.type || 'text',
                            accessor: value.accessor || key,
                            group,
                        },
                    ];
                }
            });
        };
        return processColumns(resourceColumns);
    }
    getPrintableColumns(resourceMeta) {
        const processColumns = (columns, parent = '') => {
            return (Object.entries(columns)
                .filter(([_key, value]) => value.printable !== false)
                .flatMap(([key, value]) => {
                if (value.type === 'collection' &&
                    value.collectionOf === 'object') {
                    return processColumns(value.columns, key);
                }
                else {
                    const group = parent;
                    return [
                        {
                            name: this.i18nService.t(value.name, {
                                defaultValue: value.name,
                            }),
                            type: value.type || 'text',
                            accessor: value.accessor || key,
                            group,
                        },
                    ];
                }
            }));
        };
        return processColumns(resourceMeta.columns);
    }
    createWorkbook(data, exportableColumns) {
        const workbook = xlsx.utils.book_new();
        const worksheetData = data.map((item) => exportableColumns.map((col) => (0, lodash_1.get)(item, (0, utils_1.getDataAccessor)(col))));
        worksheetData.unshift(exportableColumns.map((col) => col.name));
        const worksheet = xlsx.utils.aoa_to_sheet(worksheetData);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Exported Data');
        return workbook;
    }
    exportWorkbook(workbook, format) {
        if (format.toLowerCase() === 'csv') {
            return xlsx.write(workbook, { type: 'buffer', bookType: 'csv' });
        }
        else if (format.toLowerCase() === 'xlsx') {
            return xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });
        }
    }
};
exports.ExportResourceService = ExportResourceService;
exports.ExportResourceService = ExportResourceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExportAls_1.ExportAls,
        ExportPdf_1.ExportPdf,
        ResourceService_1.ResourceService,
        core_1.ModuleRef,
        nestjs_i18n_1.I18nService])
], ExportResourceService);
//# sourceMappingURL=ExportService.js.map