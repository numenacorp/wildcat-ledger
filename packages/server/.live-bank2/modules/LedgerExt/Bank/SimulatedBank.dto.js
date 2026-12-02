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
exports.AppendSimulatedBankLinesDto = exports.PutSimulatedBankFeedDto = exports.SimulatedBankLineDto = exports.SimulatedBankAccountDto = exports.SIMULATED_BANK_MAX_LINES = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
exports.SIMULATED_BANK_MAX_LINES = 5000;
const SIGNED_MONEY = /^-?\d{1,10}(\.\d{1,2})?$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[A-Za-z0-9_-]{1,80}$/;
let SimulatedBankAccountDto = class SimulatedBankAccountDto {
};
exports.SimulatedBankAccountDto = SimulatedBankAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(ID),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(8),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "mask", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['depository', 'credit'] }),
    (0, class_validator_1.IsIn)(['depository', 'credit']),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "subtype", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: "The balance before the feed's first line",
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(SIGNED_MONEY),
    __metadata("design:type", String)
], SimulatedBankAccountDto.prototype, "openingBalance", void 0);
exports.SimulatedBankAccountDto = SimulatedBankAccountDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], SimulatedBankAccountDto);
let SimulatedBankLineDto = class SimulatedBankLineDto {
};
exports.SimulatedBankLineDto = SimulatedBankLineDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(ID),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(ID),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The day it posted, YYYY-MM-DD' }),
    (0, class_validator_1.Matches)(DAY),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Money in is positive, money out negative' }),
    (0, class_validator_1.Matches)(SIGNED_MONEY),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], SimulatedBankLineDto.prototype, "counterparty", void 0);
exports.SimulatedBankLineDto = SimulatedBankLineDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], SimulatedBankLineDto);
let PutSimulatedBankFeedDto = class PutSimulatedBankFeedDto {
};
exports.PutSimulatedBankFeedDto = PutSimulatedBankFeedDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], PutSimulatedBankFeedDto.prototype, "institutionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], PutSimulatedBankFeedDto.prototype, "institutionName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SimulatedBankAccountDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SimulatedBankAccountDto),
    __metadata("design:type", Array)
], PutSimulatedBankFeedDto.prototype, "accounts", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SimulatedBankLineDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(exports.SIMULATED_BANK_MAX_LINES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SimulatedBankLineDto),
    __metadata("design:type", Array)
], PutSimulatedBankFeedDto.prototype, "lines", void 0);
exports.PutSimulatedBankFeedDto = PutSimulatedBankFeedDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], PutSimulatedBankFeedDto);
let AppendSimulatedBankLinesDto = class AppendSimulatedBankLinesDto {
};
exports.AppendSimulatedBankLinesDto = AppendSimulatedBankLinesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SimulatedBankLineDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(exports.SIMULATED_BANK_MAX_LINES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SimulatedBankLineDto),
    __metadata("design:type", Array)
], AppendSimulatedBankLinesDto.prototype, "lines", void 0);
exports.AppendSimulatedBankLinesDto = AppendSimulatedBankLinesDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], AppendSimulatedBankLinesDto);
//# sourceMappingURL=SimulatedBank.dto.js.map