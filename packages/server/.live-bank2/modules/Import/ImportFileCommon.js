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
exports.ImportFileCommon = void 0;
const bluebird = require("bluebird");
const R = require("ramda");
const lodash_1 = require("lodash");
const ImportFileDataValidator_1 = require("./ImportFileDataValidator");
const _utils_1 = require("./_utils");
const ResourceService_1 = require("../Resource/ResourceService");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../Items/ServiceError");
const ImportableRegistry_1 = require("./ImportableRegistry");
let ImportFileCommon = class ImportFileCommon {
    constructor(importFileValidator, resource, importableRegistry) {
        this.importFileValidator = importFileValidator;
        this.resource = resource;
        this.importableRegistry = importableRegistry;
    }
    async import(importFile, parsedData, trx) {
        const resourceFields = await this.resource.getResourceFields2(importFile.resource);
        const importable = await this.importableRegistry.getImportable(importFile.resource);
        const concurrency = importable.concurrency || 10;
        const success = [];
        const failed = [];
        const importAsync = async (objectDTO, index) => {
            const context = {
                rowIndex: index,
                import: importFile,
            };
            const transformedDTO = importable.transform(objectDTO, context);
            const rowNumber = index + 1;
            const uniqueValue = (0, _utils_1.getUniqueImportableValue)(resourceFields, objectDTO);
            const errorContext = {
                rowNumber,
                uniqueValue,
            };
            try {
                await this.importFileValidator.validateData(resourceFields, transformedDTO);
                try {
                    const data = await importable.importable(transformedDTO, trx);
                    success.push({ index, data });
                }
                catch (err) {
                    if (err instanceof ServiceError_1.ServiceError) {
                        const error = [
                            {
                                errorCode: 'ServiceError',
                                errorMessage: err.message || err.errorType,
                                ...errorContext,
                            },
                        ];
                        failed.push({ index, error });
                    }
                    else {
                        const error = [
                            {
                                errorCode: 'UnknownError',
                                errorMessage: 'Unknown error occurred',
                                ...errorContext,
                            },
                        ];
                        failed.push({ index, error });
                    }
                }
            }
            catch (errors) {
                const error = errors.map((er) => ({ ...er, ...errorContext }));
                failed.push({ index, error });
            }
        };
        await bluebird.map(parsedData, importAsync, { concurrency });
        return [success, failed];
    }
    async validateParamsSchema(resourceName, params) {
        const importable = await this.importableRegistry.getImportable(resourceName);
        const yupSchema = importable.paramsValidationSchema();
        try {
            await yupSchema.validate(params, { abortEarly: false });
        }
        catch (validationError) {
            const errors = validationError.inner.map((error) => ({
                errorCode: 'ParamsValidationError',
                errorMessage: error.errors,
            }));
            throw errors;
        }
    }
    async validateParams(resourceName, params) {
        const importable = await this.importableRegistry.getImportable(resourceName);
        await importable.validateParams(params);
    }
    async transformParams(resourceName, params) {
        const importable = await this.importableRegistry.getImportable(resourceName);
        return importable.transformParams(params);
    }
    parseSheetColumns(json) {
        return R.compose(Object.keys, _utils_1.trimObject, lodash_1.first)(json);
    }
};
exports.ImportFileCommon = ImportFileCommon;
exports.ImportFileCommon = ImportFileCommon = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ImportFileDataValidator_1.ImportFileDataValidator,
        ResourceService_1.ResourceService,
        ImportableRegistry_1.ImportableRegistry])
], ImportFileCommon);
//# sourceMappingURL=ImportFileCommon.js.map