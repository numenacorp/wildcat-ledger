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
exports.RemoveLedgerTrackingLinksDto = exports.CreateLedgerTrackingLinksDto = exports.RenameLedgerTrackingOptionDto = exports.CreateLedgerTrackingCategoryDto = exports.LedgerTrackingOptionDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerManualJournal_dto_1 = require("../ManualJournals/LedgerManualJournal.dto");
const tracking_constants_1 = require("./tracking.constants");
const optionalName = () => (target, key) => {
    (0, swagger_1.ApiProperty)({ required: false, nullable: true })(target, key);
    (0, class_validator_1.ValidateIf)((dto) => dto[key] !== null && dto[key] !== undefined)(target, key);
    (0, class_validator_1.IsString)()(target, key);
    (0, class_validator_1.IsNotEmpty)()(target, key);
    (0, class_validator_1.MaxLength)(255)(target, key);
};
let LedgerTrackingOptionDto = class LedgerTrackingOptionDto {
};
exports.LedgerTrackingOptionDto = LedgerTrackingOptionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name the option is matched by' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerTrackingOptionDto.prototype, "name", void 0);
__decorate([
    optionalName(),
    __metadata("design:type", String)
], LedgerTrackingOptionDto.prototype, "displayName", void 0);
exports.LedgerTrackingOptionDto = LedgerTrackingOptionDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerTrackingOptionDto);
let CreateLedgerTrackingCategoryDto = class CreateLedgerTrackingCategoryDto {
};
exports.CreateLedgerTrackingCategoryDto = CreateLedgerTrackingCategoryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name the category is matched by' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerTrackingCategoryDto.prototype, "name", void 0);
__decorate([
    optionalName(),
    __metadata("design:type", String)
], CreateLedgerTrackingCategoryDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerTrackingOptionDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(tracking_constants_1.CATEGORY_MAX_OPTIONS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerTrackingOptionDto),
    __metadata("design:type", Array)
], CreateLedgerTrackingCategoryDto.prototype, "options", void 0);
exports.CreateLedgerTrackingCategoryDto = CreateLedgerTrackingCategoryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerTrackingCategoryDto);
let RenameLedgerTrackingOptionDto = class RenameLedgerTrackingOptionDto {
};
exports.RenameLedgerTrackingOptionDto = RenameLedgerTrackingOptionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name the option is shown under',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], RenameLedgerTrackingOptionDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'False archives the option: it stays on the lines that carry it and takes no new one. True restores it',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RenameLedgerTrackingOptionDto.prototype, "active", void 0);
exports.RenameLedgerTrackingOptionDto = RenameLedgerTrackingOptionDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], RenameLedgerTrackingOptionDto);
let CreateLedgerTrackingLinksDto = class CreateLedgerTrackingLinksDto {
};
exports.CreateLedgerTrackingLinksDto = CreateLedgerTrackingLinksDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: Object.keys(tracking_constants_1.LINE_TYPES) }),
    (0, class_validator_1.IsIn)(Object.keys(tracking_constants_1.LINE_TYPES)),
    __metadata("design:type", String)
], CreateLedgerTrackingLinksDto.prototype, "lineType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [Number] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(tracking_constants_1.LINKS_MAX_LINES),
    (0, class_validator_1.IsInt)({ each: true }),
    (0, class_validator_1.Min)(1, { each: true }),
    __metadata("design:type", Array)
], CreateLedgerTrackingLinksDto.prototype, "lineIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerManualJournal_dto_1.LedgerTrackingDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(tracking_constants_1.LINKS_MAX_TRACKING),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerManualJournal_dto_1.LedgerTrackingDto),
    __metadata("design:type", Array)
], CreateLedgerTrackingLinksDto.prototype, "tracking", void 0);
exports.CreateLedgerTrackingLinksDto = CreateLedgerTrackingLinksDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerTrackingLinksDto);
let RemoveLedgerTrackingLinksDto = class RemoveLedgerTrackingLinksDto {
};
exports.RemoveLedgerTrackingLinksDto = RemoveLedgerTrackingLinksDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [Number] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(tracking_constants_1.LINKS_MAX_LINES),
    (0, class_validator_1.IsInt)({ each: true }),
    (0, class_validator_1.Min)(1, { each: true }),
    __metadata("design:type", Array)
], RemoveLedgerTrackingLinksDto.prototype, "ids", void 0);
exports.RemoveLedgerTrackingLinksDto = RemoveLedgerTrackingLinksDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], RemoveLedgerTrackingLinksDto);
//# sourceMappingURL=LedgerTracking.dto.js.map