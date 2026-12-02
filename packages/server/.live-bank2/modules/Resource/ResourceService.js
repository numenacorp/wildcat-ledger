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
exports.ResourceService = void 0;
const core_1 = require("@nestjs/core");
const lodash_1 = require("lodash");
const nestjs_i18n_1 = require("nestjs-i18n");
const WarehousesSettings_1 = require("../Warehouses/WarehousesSettings");
const common_1 = require("@nestjs/common");
const BranchesSettings_1 = require("../Branches/BranchesSettings");
const ServiceError_1 = require("../Items/ServiceError");
const Features_1 = require("../../common/types/Features");
const _utils_1 = require("./_utils");
const ERRORS = {
    RESOURCE_MODEL_NOT_FOUND: 'RESOURCE_MODEL_NOT_FOUND',
};
let ResourceService = class ResourceService {
    constructor(branchesSettings, warehousesSettings, moduleRef, i18nService) {
        this.branchesSettings = branchesSettings;
        this.warehousesSettings = warehousesSettings;
        this.moduleRef = moduleRef;
        this.i18nService = i18nService;
        this.filterSupportFeatures = async (fields) => {
            const isMultiFeaturesEnabled = await this.branchesSettings.isMultiBranchesActive();
            const isMultiWarehousesEnabled = await this.warehousesSettings.isMultiWarehousesActive();
            return (0, lodash_1.pickBy)(fields, (field) => {
                if (!isMultiWarehousesEnabled &&
                    field.features?.includes(Features_1.Features.WAREHOUSES)) {
                    return false;
                }
                if (!isMultiFeaturesEnabled &&
                    field.features?.includes(Features_1.Features.BRANCHES)) {
                    return false;
                }
                return true;
            });
        };
    }
    getResourceModel(inputModelName) {
        const modelName = (0, _utils_1.resourceToModelName)(inputModelName);
        const resourceModel = this.moduleRef.get(modelName, { strict: false });
        if (!resourceModel) {
            throw new ServiceError_1.ServiceError(ERRORS.RESOURCE_MODEL_NOT_FOUND);
        }
        return resourceModel;
    }
    getResourceMeta(modelName, metakey) {
        const resourceModel = this.getResourceModel(modelName);
        const resourceMeta = resourceModel().getMeta(metakey);
        return resourceMeta;
    }
    getResourceFields(modelName) {
        const meta = this.getResourceMeta(modelName);
        return meta.fields;
    }
    localizeField(field) {
        return {
            ...field,
            name: this.i18nService.t(field.name, { defaultValue: field.name }),
            ...(field.importHint
                ? {
                    importHint: this.i18nService.t(field.importHint, {
                        defaultValue: field.importHint,
                    }),
                }
                : {}),
            ...(field.fieldType === 'enumeration' && field.options
                ? {
                    options: field.options.map((option) => ({
                        ...option,
                        label: this.i18nService.t(option.label, {
                            defaultValue: option.label,
                        }),
                    })),
                }
                : {}),
            ...(field.fields
                ? {
                    fields: this.localizeFields(field.fields),
                }
                : {}),
        };
    }
    localizeFields(fields) {
        return (0, lodash_1.mapValues)(fields, (field) => this.localizeField(field));
    }
    localizeColumn(column) {
        return {
            ...column,
            name: this.i18nService.t(column.name, { defaultValue: column.name }),
            ...('columns' in column
                ? {
                    columns: (0, lodash_1.mapValues)(column.columns, (nestedColumn) => this.localizeColumn(nestedColumn)),
                }
                : {}),
        };
    }
    localizeColumns(columns) {
        return (0, lodash_1.mapValues)(columns, (column) => this.localizeColumn(column));
    }
    localizeResourceMeta(meta) {
        return {
            ...meta,
            fields: this.localizeFields(meta.fields),
            fields2: this.localizeFields(meta.fields2),
            columns: this.localizeColumns(meta.columns),
        };
    }
    async getResourceFields2(modelName) {
        const meta = this.getResourceMeta(modelName);
        const filteredFields = await this.filterSupportFeatures(meta.fields2);
        return this.localizeFields(filteredFields);
    }
    async getResourceColumns(modelName) {
        const meta = this.getResourceMeta(modelName);
        return this.filterSupportFeatures(meta.columns);
    }
    getResourceImportableFields(modelName) {
        const fields = this.getResourceFields(modelName);
        return (0, lodash_1.pickBy)(fields, (field) => field.importable);
    }
};
exports.ResourceService = ResourceService;
exports.ResourceService = ResourceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BranchesSettings_1.BranchesSettingsService,
        WarehousesSettings_1.WarehousesSettings,
        core_1.ModuleRef,
        nestjs_i18n_1.I18nService])
], ResourceService);
//# sourceMappingURL=ResourceService.js.map