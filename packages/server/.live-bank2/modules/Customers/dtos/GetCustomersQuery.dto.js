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
exports.GetCustomersQueryDto = void 0;
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
const DynamicFilterQuery_dto_1 = require("../../DynamicListing/dtos/DynamicFilterQuery.dto");
const parse_boolean_1 = require("../../../utils/parse-boolean");
const class_transformer_1 = require("class-transformer");
class GetCustomersQueryDto extends DynamicFilterQuery_dto_1.DynamicFilterQueryDto {
}
exports.GetCustomersQueryDto = GetCustomersQueryDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetCustomersQueryDto.prototype, "stringifiedFilterRoles", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], GetCustomersQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], GetCustomersQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    __metadata("design:type", Boolean)
], GetCustomersQueryDto.prototype, "inactiveMode", void 0);
//# sourceMappingURL=GetCustomersQuery.dto.js.map