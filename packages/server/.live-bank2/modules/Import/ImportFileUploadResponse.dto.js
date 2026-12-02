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
exports.ImportFileUploadResponseDto = exports.ImportFileUploadResourceColumnDto = exports.ImportFileUploadResourceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ImportFileUploadResourceDto {
}
exports.ImportFileUploadResourceDto = ImportFileUploadResourceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique import identifier' }),
    __metadata("design:type", String)
], ImportFileUploadResourceDto.prototype, "importId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resource name (e.g. Customer, Bill)' }),
    __metadata("design:type", String)
], ImportFileUploadResourceDto.prototype, "resource", void 0);
class ImportFileUploadResourceColumnDto {
}
exports.ImportFileUploadResourceColumnDto = ImportFileUploadResourceColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resource column key' }),
    __metadata("design:type", String)
], ImportFileUploadResourceColumnDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resource column display name' }),
    __metadata("design:type", String)
], ImportFileUploadResourceColumnDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the column is required' }),
    __metadata("design:type", Boolean)
], ImportFileUploadResourceColumnDto.prototype, "required", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Column hint text' }),
    __metadata("design:type", String)
], ImportFileUploadResourceColumnDto.prototype, "hint", void 0);
class ImportFileUploadResponseDto {
}
exports.ImportFileUploadResponseDto = ImportFileUploadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Created import identifier and resource',
        type: ImportFileUploadResourceDto,
    }),
    __metadata("design:type", ImportFileUploadResourceDto)
], ImportFileUploadResponseDto.prototype, "import", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Columns detected in the uploaded sheet',
        type: [String],
    }),
    __metadata("design:type", Array)
], ImportFileUploadResponseDto.prototype, "sheetColumns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Columns defined by the target resource',
        type: [ImportFileUploadResourceColumnDto],
    }),
    __metadata("design:type", Array)
], ImportFileUploadResponseDto.prototype, "resourceColumns", void 0);
//# sourceMappingURL=ImportFileUploadResponse.dto.js.map