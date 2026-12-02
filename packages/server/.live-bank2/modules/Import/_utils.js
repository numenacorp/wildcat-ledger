"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readImportFile = exports.deleteImportFile = exports.getImportsStoragePath = exports.getMapToPath = exports.sanitizeSheetData = exports.getFieldKey = exports.parseKey = exports.valueParser = exports.getResourceColumns = exports.transformInputToGroupedFields = exports.parseBoolean = exports.validateSheetEmpty = exports.getUniqueImportableValue = exports.getSheetColumns = exports.sanitizeResourceName = exports.getUnmappedSheetColumns = exports.convertFieldsToYupValidation = exports.ERRORS = void 0;
exports.trimObject = trimObject;
exports.aggregate = aggregate;
const Yup = require("yup");
const moment = require("moment");
const R = require("ramda");
const fs = require("fs/promises");
const path = require("path");
const lodash_1 = require("lodash");
const pluralize = require("pluralize");
const multi_number_parse_1 = require("../../utils/multi-number-parse");
const ServiceError_1 = require("../Items/ServiceError");
exports.ERRORS = {
    RESOURCE_NOT_IMPORTABLE: 'RESOURCE_NOT_IMPORTABLE',
    INVALID_MAP_ATTRS: 'INVALID_MAP_ATTRS',
    DUPLICATED_FROM_MAP_ATTR: 'DUPLICATED_FROM_MAP_ATTR',
    DUPLICATED_TO_MAP_ATTR: 'DUPLICATED_TO_MAP_ATTR',
    IMPORT_FILE_NOT_MAPPED: 'IMPORT_FILE_NOT_MAPPED',
    INVALID_MAP_DATE_FORMAT: 'INVALID_MAP_DATE_FORMAT',
    MAP_DATE_FORMAT_NOT_DEFINED: 'MAP_DATE_FORMAT_NOT_DEFINED',
    IMPORTED_SHEET_EMPTY: 'IMPORTED_SHEET_EMPTY',
};
function trimObject(obj) {
    return Object.entries(obj).reduce((acc, [key, value]) => {
        const trimmedKey = key.trim();
        const trimmedValue = typeof value === 'string' ? value.trim() : value;
        return { ...acc, [trimmedKey]: trimmedValue };
    }, {});
}
const convertFieldsToYupValidation = (fields) => {
    const yupSchema = {};
    Object.keys(fields).forEach((fieldName) => {
        const field = fields[fieldName];
        let fieldSchema;
        fieldSchema = Yup.string().label(field.name);
        if (field.fieldType === 'text') {
            if (!(0, lodash_1.isUndefined)(field.minLength)) {
                fieldSchema = fieldSchema.min(field.minLength, `Minimum length is ${field.minLength} characters`);
            }
            if (!(0, lodash_1.isUndefined)(field.maxLength)) {
                fieldSchema = fieldSchema.max(field.maxLength, `Maximum length is ${field.maxLength} characters`);
            }
        }
        else if (field.fieldType === 'number') {
            fieldSchema = Yup.number().label(field.name);
            if (!(0, lodash_1.isUndefined)(field.max)) {
                fieldSchema = fieldSchema.max(field.max);
            }
            if (!(0, lodash_1.isUndefined)(field.min)) {
                fieldSchema = fieldSchema.min(field.min);
            }
        }
        else if (field.fieldType === 'boolean') {
            fieldSchema = Yup.boolean().label(field.name);
        }
        else if (field.fieldType === 'enumeration') {
            const options = field.options.reduce((acc, option) => {
                acc[option.key] = option.label;
                return acc;
            }, {});
            fieldSchema = Yup.string().oneOf(Object.keys(options)).label(field.name);
        }
        else if (field.fieldType === 'date') {
            fieldSchema = fieldSchema.test('date validation', 'Invalid date or format. The string should be a valid YYYY-MM-DD format.', (val) => {
                if (!val) {
                    return true;
                }
                return moment(val, 'YYYY-MM-DD', true).isValid();
            });
        }
        else if (field.fieldType === 'url') {
            fieldSchema = fieldSchema.url();
        }
        else if (field.fieldType === 'collection') {
            const nestedFieldShema = (0, exports.convertFieldsToYupValidation)(field.fields);
            fieldSchema = Yup.array().label(field.name);
            if (!(0, lodash_1.isUndefined)(field.collectionMaxLength)) {
                fieldSchema = fieldSchema.max(field.collectionMaxLength);
            }
            if (!(0, lodash_1.isUndefined)(field.collectionMinLength)) {
                fieldSchema = fieldSchema.min(field.collectionMinLength);
            }
            fieldSchema = fieldSchema.of(nestedFieldShema);
        }
        if (field.required) {
            fieldSchema = fieldSchema.required();
        }
        const _fieldName = parseFieldName(fieldName, field);
        yupSchema[_fieldName] = fieldSchema;
    });
    return Yup.object().shape(yupSchema);
};
exports.convertFieldsToYupValidation = convertFieldsToYupValidation;
const parseFieldName = (fieldName, field) => {
    let _key = fieldName;
    if (field.dataTransferObjectKey) {
        _key = field.dataTransferObjectKey;
    }
    return _key;
};
const getUnmappedSheetColumns = (columns, mapping) => {
    return columns.filter((column) => !mapping.some((map) => map.from === column));
};
exports.getUnmappedSheetColumns = getUnmappedSheetColumns;
const sanitizeResourceName = (resourceName) => {
    return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(pluralize(resourceName, 1)));
};
exports.sanitizeResourceName = sanitizeResourceName;
const getSheetColumns = (sheetData) => {
    return Object.keys((0, lodash_1.first)(sheetData));
};
exports.getSheetColumns = getSheetColumns;
const getUniqueImportableValue = (importableFields, objectDTO) => {
    const uniqueImportableValue = (0, lodash_1.pickBy)(importableFields, (field) => field.unique);
    const uniqueImportableKeys = Object.keys(uniqueImportableValue);
    const uniqueImportableKey = (0, lodash_1.first)(uniqueImportableKeys);
    return (0, lodash_1.defaultTo)(objectDTO[uniqueImportableKey], '');
};
exports.getUniqueImportableValue = getUniqueImportableValue;
const validateSheetEmpty = (sheetData) => {
    if ((0, lodash_1.isEmpty)(sheetData)) {
        throw new ServiceError_1.ServiceError(exports.ERRORS.IMPORTED_SHEET_EMPTY);
    }
};
exports.validateSheetEmpty = validateSheetEmpty;
const booleanValuesRepresentingTrue = ['true', 'yes', 'y', 't', '1'];
const booleanValuesRepresentingFalse = ['false', 'no', 'n', 'f', '0'];
const parseBoolean = (value) => {
    const normalizeValue = (value) => value.toString().trim().toLowerCase();
    const normalizedValue = normalizeValue(value);
    const valuesRepresentingTrue = booleanValuesRepresentingTrue.map(normalizeValue);
    const valueRepresentingFalse = booleanValuesRepresentingFalse.map(normalizeValue);
    if (valuesRepresentingTrue.includes(normalizedValue)) {
        return true;
    }
    else if (valueRepresentingFalse.includes(normalizedValue)) {
        return false;
    }
    return null;
};
exports.parseBoolean = parseBoolean;
const transformInputToGroupedFields = (input) => {
    const output = [];
    const mainGroup = {
        groupLabel: '',
        groupKey: '',
        fields: [],
    };
    input.forEach((item) => {
        if (!item.fields) {
            mainGroup.fields.push(item);
        }
        else {
            output.push({
                groupLabel: item.name,
                groupKey: item.key,
                fields: item.fields,
            });
        }
    });
    if (mainGroup.fields.length > 0) {
        output.unshift(mainGroup);
    }
    return output;
};
exports.transformInputToGroupedFields = transformInputToGroupedFields;
const getResourceColumns = (resourceColumns) => {
    const mapColumn = (group) => ([fieldKey, { name, importHint, required, order, ...field }]) => {
        const extra = {};
        const key = fieldKey;
        if (group) {
            extra.group = group;
        }
        if (field.fieldType === 'collection') {
            extra.fields = mapColumns(field.fields, key);
        }
        return {
            key,
            name,
            required,
            hint: importHint,
            order,
            ...extra,
        };
    };
    const sortColumn = (a, b) => a.order && b.order ? a.order - b.order : a.order ? -1 : b.order ? 1 : 0;
    const mapColumns = (columns, parentKey = '') => Object.entries(columns).map(mapColumn(parentKey)).sort(sortColumn);
    return R.compose(exports.transformInputToGroupedFields, mapColumns)(resourceColumns);
};
exports.getResourceColumns = getResourceColumns;
const valueParser = (fields, modelResolver, trx) => async (value, key, group = '') => {
    let _value = value;
    const fieldKey = key.includes('.') ? key.split('.')[0] : key;
    const field = group ? fields[group]?.fields[fieldKey] : fields[fieldKey];
    if (field.fieldType === 'boolean') {
        _value = (0, exports.parseBoolean)(value);
    }
    else if (field.fieldType === 'enumeration') {
        const option = (0, lodash_1.get)(field, 'options', []).find((option) => option.label?.toLowerCase() === value?.toLowerCase());
        _value = (0, lodash_1.get)(option, 'key');
    }
    else if (field.fieldType === 'number') {
        _value = (0, multi_number_parse_1.multiNumberParse)(value);
    }
    else if (field.fieldType === 'relation') {
        const RelationModel = modelResolver(field.relationModel);
        if (!RelationModel) {
            throw new Error(`The relation model of ${key} field is not exist.`);
        }
        const relationQuery = RelationModel.query(trx);
        const relationKeys = (0, lodash_1.castArray)(field?.relationImportMatch);
        relationQuery.where(function () {
            relationKeys.forEach((relationKey) => {
                this.orWhereRaw('LOWER(??) = LOWER(?)', [relationKey, value]);
            });
        });
        const result = await relationQuery.first();
        _value = (0, lodash_1.get)(result, 'id');
    }
    else if (field.fieldType === 'collection') {
        const ObjectFieldKey = key.includes('.') ? key.split('.')[1] : key;
        const _valueParser = (0, exports.valueParser)(fields, modelResolver);
        _value = await _valueParser(value, ObjectFieldKey, fieldKey);
    }
    return _value;
};
exports.valueParser = valueParser;
const parseKey = (fields) => (key) => {
    const fieldKey = (0, exports.getFieldKey)(key);
    const field = fields[fieldKey];
    let _key = key;
    if (field.fieldType === 'collection') {
        if (field.collectionOf === 'object') {
            const nestedFieldKey = (0, lodash_1.last)(key.split('.'));
            _key = `${fieldKey}[0].${nestedFieldKey}`;
        }
        else if (field.collectionOf === 'string' ||
            field.collectionOf ||
            'numberic') {
            _key = `${fieldKey}`;
        }
    }
    return _key;
};
exports.parseKey = parseKey;
const getFieldKey = (input) => {
    const keys = (0, lodash_1.split)(input, '.');
    const firstKey = (0, lodash_1.head)(keys).split('[')[0];
    return firstKey;
};
exports.getFieldKey = getFieldKey;
function aggregate(input, comparatorAttr, groupOn) {
    return input.reduce((acc, curr) => {
        if (curr[comparatorAttr] === undefined || curr[comparatorAttr] === null) {
            acc.push({ ...curr });
            return acc;
        }
        const existingEntry = acc.find((entry) => entry[comparatorAttr] === curr[comparatorAttr]);
        if (existingEntry) {
            existingEntry[groupOn].push(...curr[groupOn]);
        }
        else {
            acc.push({ ...curr });
        }
        return acc;
    }, []);
}
const sanitizeSheetData = (json) => {
    return R.compose(R.map(trimObject))(json);
};
exports.sanitizeSheetData = sanitizeSheetData;
const getMapToPath = (to, group = '') => group ? `${group}.${to}` : to;
exports.getMapToPath = getMapToPath;
const getImportsStoragePath = () => {
    return path.join(global.__static_dirname, `/imports`);
};
exports.getImportsStoragePath = getImportsStoragePath;
const deleteImportFile = async (filename) => {
    const filePath = (0, exports.getImportsStoragePath)();
    await fs.unlink(`${filePath}/${filename}`).catch((error) => {
        if (error.code !== 'ENOENT') {
            throw error;
        }
    });
};
exports.deleteImportFile = deleteImportFile;
const readImportFile = (filename) => {
    const filePath = (0, exports.getImportsStoragePath)();
    return fs.readFile(`${filePath}/${filename}`);
};
exports.readImportFile = readImportFile;
//# sourceMappingURL=_utils.js.map