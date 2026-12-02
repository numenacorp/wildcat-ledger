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
exports.UpdateLedgerVendorDto = exports.UpsertLedgerVendorDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const optionalText = (max) => (target, key) => {
    (0, swagger_1.ApiProperty)({ required: false, nullable: true })(target, key);
    (0, class_validator_1.ValidateIf)((dto) => dto[key] !== null && dto[key] !== undefined)(target, key);
    (0, class_validator_1.IsString)()(target, key);
    (0, class_validator_1.MaxLength)(max)(target, key);
};
let UpsertLedgerVendorDto = class UpsertLedgerVendorDto {
};
exports.UpsertLedgerVendorDto = UpsertLedgerVendorDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "externalId", void 0);
__decorate([
    optionalText(255),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "companyName", void 0);
__decorate([
    optionalText(255),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "individualName", void 0);
__decorate([
    optionalText(255),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "email", void 0);
__decorate([
    optionalText(60),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "mobilePhone", void 0);
__decorate([
    optionalText(60),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "officePhone", void 0);
__decorate([
    optionalText(2000),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "addressString", void 0);
__decorate([
    optionalText(10000),
    __metadata("design:type", String)
], UpsertLedgerVendorDto.prototype, "notes", void 0);
exports.UpsertLedgerVendorDto = UpsertLedgerVendorDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], UpsertLedgerVendorDto);
let UpdateLedgerVendorDto = class UpdateLedgerVendorDto extends UpsertLedgerVendorDto {
};
exports.UpdateLedgerVendorDto = UpdateLedgerVendorDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The version of the record the change was made from',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateLedgerVendorDto.prototype, "version", void 0);
exports.UpdateLedgerVendorDto = UpdateLedgerVendorDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], UpdateLedgerVendorDto);
//# sourceMappingURL=LedgerVendor.dto.js.map