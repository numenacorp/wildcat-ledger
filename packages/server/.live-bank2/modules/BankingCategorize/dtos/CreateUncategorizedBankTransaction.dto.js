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
exports.UncategorizedBankTransactionDto = void 0;
const class_validator_1 = require("class-validator");
class UncategorizedBankTransactionDto {
}
exports.UncategorizedBankTransactionDto = UncategorizedBankTransactionDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], UncategorizedBankTransactionDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UncategorizedBankTransactionDto.prototype, "accountId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UncategorizedBankTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "payee", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "plaidTransactionId", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UncategorizedBankTransactionDto.prototype, "pending", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "pendingPlaidTransactionId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UncategorizedBankTransactionDto.prototype, "batch", void 0);
//# sourceMappingURL=CreateUncategorizedBankTransaction.dto.js.map