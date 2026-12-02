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
exports.ResourceMetaResponseDto = exports.ModelPrintMetaDto = exports.ModelMetaColumnCollectionDto = exports.ModelMetaColumnTextDto = exports.ModelMetaColumnMetaDto = exports.ModelMetaFieldCollectionDto = exports.ModelMetaFieldRelationDto = exports.ModelMetaFieldEnumerationDto = exports.ModelMetaFieldUrlDto = exports.ModelMetaFieldDateDto = exports.ModelMetaFieldBooleanDto = exports.ModelMetaFieldNumberDto = exports.ModelMetaFieldTextDto = exports.ModelMetaFieldCommonDto = exports.ModelMetaEnumerationOptionDto = exports.ModelMetaDefaultSortDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ModelMetaDefaultSortDto {
}
exports.ModelMetaDefaultSortDto = ModelMetaDefaultSortDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The sort order',
        example: 'DESC',
        enum: ['DESC', 'ASC'],
    }),
    __metadata("design:type", String)
], ModelMetaDefaultSortDto.prototype, "sortOrder", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The sort field',
        example: 'createdAt',
    }),
    __metadata("design:type", String)
], ModelMetaDefaultSortDto.prototype, "sortField", void 0);
class ModelMetaEnumerationOptionDto {
}
exports.ModelMetaEnumerationOptionDto = ModelMetaEnumerationOptionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The option key',
        example: 'active',
    }),
    __metadata("design:type", String)
], ModelMetaEnumerationOptionDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The option label',
        example: 'Active',
    }),
    __metadata("design:type", String)
], ModelMetaEnumerationOptionDto.prototype, "label", void 0);
class ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldCommonDto = ModelMetaFieldCommonDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field name',
        example: 'Customer Name',
    }),
    __metadata("design:type", String)
], ModelMetaFieldCommonDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The database column name',
        example: 'customerName',
    }),
    __metadata("design:type", String)
], ModelMetaFieldCommonDto.prototype, "column", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the field is columnable',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], ModelMetaFieldCommonDto.prototype, "columnable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the field is required',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], ModelMetaFieldCommonDto.prototype, "required", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The import hint for the field',
        example: 'Enter the customer display name',
        required: false,
    }),
    __metadata("design:type", String)
], ModelMetaFieldCommonDto.prototype, "importHint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The importable relation label',
        example: 'displayName',
        required: false,
    }),
    __metadata("design:type", String)
], ModelMetaFieldCommonDto.prototype, "importableRelationLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field order',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldCommonDto.prototype, "order", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the field is unique',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldCommonDto.prototype, "unique", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The data transfer object key',
        example: 'customerDisplayName',
        required: false,
    }),
    __metadata("design:type", String)
], ModelMetaFieldCommonDto.prototype, "dataTransferObjectKey", void 0);
class ModelMetaFieldTextDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldTextDto = ModelMetaFieldTextDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'text',
    }),
    __metadata("design:type", String)
], ModelMetaFieldTextDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The minimum length',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldTextDto.prototype, "minLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The maximum length',
        example: 255,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldTextDto.prototype, "maxLength", void 0);
class ModelMetaFieldNumberDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldNumberDto = ModelMetaFieldNumberDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'number',
    }),
    __metadata("design:type", String)
], ModelMetaFieldNumberDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The minimum value',
        example: 0,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldNumberDto.prototype, "min", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The maximum value',
        example: 999999,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldNumberDto.prototype, "max", void 0);
class ModelMetaFieldBooleanDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldBooleanDto = ModelMetaFieldBooleanDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'boolean',
    }),
    __metadata("design:type", String)
], ModelMetaFieldBooleanDto.prototype, "fieldType", void 0);
class ModelMetaFieldDateDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldDateDto = ModelMetaFieldDateDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'date',
    }),
    __metadata("design:type", String)
], ModelMetaFieldDateDto.prototype, "fieldType", void 0);
class ModelMetaFieldUrlDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldUrlDto = ModelMetaFieldUrlDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'url',
    }),
    __metadata("design:type", String)
], ModelMetaFieldUrlDto.prototype, "fieldType", void 0);
class ModelMetaFieldEnumerationDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldEnumerationDto = ModelMetaFieldEnumerationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'enumeration',
    }),
    __metadata("design:type", String)
], ModelMetaFieldEnumerationDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The enumeration options',
        type: 'array',
        items: { $ref: (0, swagger_1.getSchemaPath)(ModelMetaEnumerationOptionDto) },
    }),
    __metadata("design:type", Array)
], ModelMetaFieldEnumerationDto.prototype, "options", void 0);
class ModelMetaFieldRelationDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldRelationDto = ModelMetaFieldRelationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'relation',
    }),
    __metadata("design:type", String)
], ModelMetaFieldRelationDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The relation type',
        example: 'enumeration',
    }),
    __metadata("design:type", String)
], ModelMetaFieldRelationDto.prototype, "relationType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The relation key',
        example: 'customerId',
    }),
    __metadata("design:type", String)
], ModelMetaFieldRelationDto.prototype, "relationKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The relation entity label',
        example: 'displayName',
    }),
    __metadata("design:type", String)
], ModelMetaFieldRelationDto.prototype, "relationEntityLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The relation entity key',
        example: 'id',
    }),
    __metadata("design:type", String)
], ModelMetaFieldRelationDto.prototype, "relationEntityKey", void 0);
class ModelMetaFieldCollectionDto extends ModelMetaFieldCommonDto {
}
exports.ModelMetaFieldCollectionDto = ModelMetaFieldCollectionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field type',
        example: 'collection',
    }),
    __metadata("design:type", String)
], ModelMetaFieldCollectionDto.prototype, "fieldType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The collection type',
        example: 'object',
    }),
    __metadata("design:type", String)
], ModelMetaFieldCollectionDto.prototype, "collectionOf", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The minimum collection length',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldCollectionDto.prototype, "collectionMinLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The maximum collection length',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], ModelMetaFieldCollectionDto.prototype, "collectionMaxLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested fields',
        required: false,
    }),
    __metadata("design:type", Object)
], ModelMetaFieldCollectionDto.prototype, "fields", void 0);
class ModelMetaColumnMetaDto {
}
exports.ModelMetaColumnMetaDto = ModelMetaColumnMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The column name',
        example: 'Customer Name',
    }),
    __metadata("design:type", String)
], ModelMetaColumnMetaDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The column accessor',
        example: 'customer.displayName',
        required: false,
    }),
    __metadata("design:type", String)
], ModelMetaColumnMetaDto.prototype, "accessor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the column is exportable',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], ModelMetaColumnMetaDto.prototype, "exportable", void 0);
class ModelMetaColumnTextDto extends ModelMetaColumnMetaDto {
}
exports.ModelMetaColumnTextDto = ModelMetaColumnTextDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The column type',
        example: 'text',
    }),
    __metadata("design:type", String)
], ModelMetaColumnTextDto.prototype, "type", void 0);
class ModelMetaColumnCollectionDto extends ModelMetaColumnMetaDto {
}
exports.ModelMetaColumnCollectionDto = ModelMetaColumnCollectionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The column type',
        example: 'collection',
    }),
    __metadata("design:type", String)
], ModelMetaColumnCollectionDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The collection type',
        example: 'object',
    }),
    __metadata("design:type", String)
], ModelMetaColumnCollectionDto.prototype, "collectionOf", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested columns',
        type: 'object',
        additionalProperties: { $ref: (0, swagger_1.getSchemaPath)(ModelMetaColumnTextDto) },
    }),
    __metadata("design:type", Object)
], ModelMetaColumnCollectionDto.prototype, "columns", void 0);
class ModelPrintMetaDto {
}
exports.ModelPrintMetaDto = ModelPrintMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The page title for print',
        example: 'Invoice INV-0001',
    }),
    __metadata("design:type", String)
], ModelPrintMetaDto.prototype, "pageTitle", void 0);
class ResourceMetaResponseDto {
}
exports.ResourceMetaResponseDto = ResourceMetaResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The default filter field',
        example: 'query',
    }),
    __metadata("design:type", String)
], ResourceMetaResponseDto.prototype, "defaultFilterField", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The default sort configuration',
        type: () => ModelMetaDefaultSortDto,
    }),
    __metadata("design:type", ModelMetaDefaultSortDto)
], ResourceMetaResponseDto.prototype, "defaultSort", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the resource is exportable',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], ResourceMetaResponseDto.prototype, "exportable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field to flatten on during export',
        example: 'entries',
        required: false,
    }),
    __metadata("design:type", String)
], ResourceMetaResponseDto.prototype, "exportFlattenOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the resource is importable',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], ResourceMetaResponseDto.prototype, "importable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The import aggregator field',
        example: 'entries',
        required: false,
    }),
    __metadata("design:type", String)
], ResourceMetaResponseDto.prototype, "importAggregator", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field to aggregate on during import',
        example: 'referenceNo',
        required: false,
    }),
    __metadata("design:type", String)
], ResourceMetaResponseDto.prototype, "importAggregateOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field to aggregate by during import',
        example: 'id',
        required: false,
    }),
    __metadata("design:type", String)
], ResourceMetaResponseDto.prototype, "importAggregateBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The print metadata',
        type: () => ModelPrintMetaDto,
        required: false,
    }),
    __metadata("design:type", ModelPrintMetaDto)
], ResourceMetaResponseDto.prototype, "print", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The resource fields (legacy format)',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], ResourceMetaResponseDto.prototype, "fields", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The resource fields (new format)',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], ResourceMetaResponseDto.prototype, "fields2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The resource columns',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], ResourceMetaResponseDto.prototype, "columns", void 0);
//# sourceMappingURL=ResourceMetaResponse.dto.js.map