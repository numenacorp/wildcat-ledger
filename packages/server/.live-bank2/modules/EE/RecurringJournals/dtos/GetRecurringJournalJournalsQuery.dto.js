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
exports.GetRecurringJournalJournalsQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../../common/decorators/Validators");
class GetRecurringJournalJournalsQueryDto {
}
exports.GetRecurringJournalJournalsQueryDto = GetRecurringJournalJournalsQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page number (1-based)', type: Number }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], GetRecurringJournalJournalsQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page size', type: Number }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], GetRecurringJournalJournalsQueryDto.prototype, "pageSize", void 0);
//# sourceMappingURL=GetRecurringJournalJournalsQuery.dto.js.map