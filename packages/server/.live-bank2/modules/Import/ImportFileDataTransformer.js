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
exports.ImportFileDataTransformer = void 0;
const bluebird = require("bluebird");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const ResourceService_1 = require("../Resource/ResourceService");
const _constants_1 = require("./_constants");
let ImportFileDataTransformer = class ImportFileDataTransformer {
    constructor(resource) {
        this.resource = resource;
    }
    async parseSheetData(importFile, importableFields, data, trx) {
        const sanitizedData = (0, _utils_1.sanitizeSheetData)(data);
        const mappedDTOs = this.mapSheetColumns(sanitizedData, importFile.mappingParsed);
        const parsedValues = await this.parseExcelValues(importableFields, mappedDTOs, trx);
        const aggregateValues = this.aggregateParsedValues(importFile.resource, parsedValues);
        return aggregateValues;
    }
    aggregateParsedValues(resourceName, parsedData) {
        let _value = parsedData;
        const meta = this.resource.getResourceMeta(resourceName);
        if (meta.importAggregator === 'group') {
            _value = (0, _utils_1.aggregate)(_value, meta.importAggregateBy, meta.importAggregateOn);
        }
        return _value;
    }
    mapSheetColumns(body, map) {
        return body.map((item) => {
            const newItem = {};
            map
                .filter((mapping) => !(0, lodash_1.isUndefined)(item[mapping.from]))
                .forEach((mapping) => {
                const toPath = (0, _utils_1.getMapToPath)(mapping.to, mapping.group);
                newItem[toPath] = item[mapping.from];
            });
            return newItem;
        });
    }
    async parseExcelValues(fields, valueDTOs, trx) {
        const modelResolver = (modelName) => {
            return this.resource.getResourceModel(modelName)();
        };
        const _valueParser = (0, _utils_1.valueParser)(fields, modelResolver, trx);
        const _keyParser = (0, _utils_1.parseKey)(fields);
        const parseAsync = async (valueDTO) => {
            const _valueDTO = (0, lodash_1.pickBy)(valueDTO, (value, key) => !(0, lodash_1.isUndefined)(fields[(0, _utils_1.getFieldKey)(key)]));
            const keys = Object.keys(_valueDTO);
            return bluebird.reduce(keys, async (acc, key) => {
                const parsedValue = await _valueParser(_valueDTO[key], key);
                const parsedKey = await _keyParser(key);
                (0, lodash_1.set)(acc, parsedKey, parsedValue);
                return acc;
            }, {});
        };
        return bluebird.map(valueDTOs, parseAsync, {
            concurrency: _constants_1.CurrencyParsingDTOs,
        });
    }
};
exports.ImportFileDataTransformer = ImportFileDataTransformer;
exports.ImportFileDataTransformer = ImportFileDataTransformer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService])
], ImportFileDataTransformer);
//# sourceMappingURL=ImportFileDataTransformer.js.map