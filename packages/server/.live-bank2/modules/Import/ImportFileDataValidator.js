"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportFileDataValidator = void 0;
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const ServiceError_1 = require("../Items/ServiceError");
let ImportFileDataValidator = class ImportFileDataValidator {
    validateResourceImportable(resourceMeta) {
        if (!resourceMeta.importable) {
            throw new ServiceError_1.ServiceError(_utils_1.ERRORS.RESOURCE_NOT_IMPORTABLE);
        }
    }
    async validateData(importableFields, data) {
        const YupSchema = (0, _utils_1.convertFieldsToYupValidation)(importableFields);
        const _data = { ...data };
        try {
            await YupSchema.validate(_data, { abortEarly: false });
        }
        catch (validationError) {
            const errors = validationError.inner.reduce((errors, error) => {
                const newErrors = error.errors.map((errMsg) => ({
                    errorCode: 'ValidationError',
                    errorMessage: errMsg,
                }));
                return [...errors, ...newErrors];
            }, []);
            throw errors;
        }
    }
};
exports.ImportFileDataValidator = ImportFileDataValidator;
exports.ImportFileDataValidator = ImportFileDataValidator = __decorate([
    (0, common_1.Injectable)()
], ImportFileDataValidator);
//# sourceMappingURL=ImportFileDataValidator.js.map