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
exports.ImportFileMapping = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const interfaces_1 = require("./interfaces");
const ResourceService_1 = require("../Resource/ResourceService");
const ServiceError_1 = require("../Items/ServiceError");
const _utils_1 = require("./_utils");
const Import_1 = require("./models/Import");
let ImportFileMapping = class ImportFileMapping {
    constructor(resource, importModel) {
        this.resource = resource;
        this.importModel = importModel;
    }
    async mapping(importId, maps) {
        const importFile = await this.importModel
            .query()
            .findOne('filename', importId)
            .throwIfNotFound();
        await this.validateMapsAttrs(importFile, maps);
        this.validateDuplicatedMapAttrs(maps);
        this.validateDateFormatMapping(importFile.resource, maps);
        const mappingStringified = JSON.stringify(maps);
        await this.importModel.query().findById(importFile.id).patch({
            mapping: mappingStringified,
        });
        return {
            import: {
                importId: importFile.importId,
                resource: importFile.resource,
            },
        };
    }
    async validateMapsAttrs(importFile, maps) {
        const fields = await this.resource.getResourceFields2(importFile.resource);
        const columnsMap = (0, lodash_1.fromPairs)(importFile.columnsParsed.map((field) => [field, '']));
        const invalid = [];
        maps.forEach((map) => {
            let _invalid = true;
            if (!map.group && fields[map.to]) {
                _invalid = false;
            }
            if (map.group && fields[map.group] && fields[map.group]?.fields[map.to]) {
                _invalid = false;
            }
            if (columnsMap[map.from]) {
                _invalid = false;
            }
            if (_invalid) {
                invalid.push(map);
            }
        });
        if (invalid.length > 0) {
            throw new ServiceError_1.ServiceError(_utils_1.ERRORS.INVALID_MAP_ATTRS);
        }
    }
    validateDuplicatedMapAttrs(maps) {
        const fromMap = {};
        const toMap = {};
        maps.forEach((map) => {
            if (fromMap[map.from]) {
                throw new ServiceError_1.ServiceError(_utils_1.ERRORS.DUPLICATED_FROM_MAP_ATTR);
            }
            else {
                fromMap[map.from] = true;
            }
            const toPath = !(0, lodash_1.isUndefined)(map?.group)
                ? `${map.group}.${map.to}`
                : map.to;
            if (toMap[toPath]) {
                throw new ServiceError_1.ServiceError(_utils_1.ERRORS.DUPLICATED_TO_MAP_ATTR);
            }
            else {
                toMap[toPath] = true;
            }
        });
    }
    validateDateFormatMapping(resource, maps) {
        const fields = this.resource.getResourceImportableFields(resource);
        maps.forEach((map) => {
            if (typeof fields[map.to] !== 'undefined' &&
                fields[map.to].fieldType === 'date') {
                if (typeof map.dateFormat !== 'undefined' &&
                    interfaces_1.ImportDateFormats.indexOf(map.dateFormat) === -1) {
                    throw new ServiceError_1.ServiceError(_utils_1.ERRORS.INVALID_MAP_DATE_FORMAT);
                }
            }
        });
    }
};
exports.ImportFileMapping = ImportFileMapping;
exports.ImportFileMapping = ImportFileMapping = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Import_1.ImportModel.name)),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService, Object])
], ImportFileMapping);
//# sourceMappingURL=ImportFileMapping.js.map