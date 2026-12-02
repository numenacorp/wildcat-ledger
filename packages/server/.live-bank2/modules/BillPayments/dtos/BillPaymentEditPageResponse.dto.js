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
exports.BillPaymentEditPageResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const BillPaymentResponse_dto_1 = require("./BillPaymentResponse.dto");
const BillPaymentPageEntry_dto_1 = require("./BillPaymentPageEntry.dto");
class BillPaymentEditPageResponseDto {
}
exports.BillPaymentEditPageResponseDto = BillPaymentEditPageResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill payment details',
        type: BillPaymentResponse_dto_1.BillPaymentResponseDto,
    }),
    (0, class_transformer_1.Type)(() => BillPaymentResponse_dto_1.BillPaymentResponseDto),
    __metadata("design:type", BillPaymentResponse_dto_1.BillPaymentResponseDto)
], BillPaymentEditPageResponseDto.prototype, "billPayment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payable bill entries',
        type: [BillPaymentPageEntry_dto_1.BillPaymentPageEntryDto],
    }),
    (0, class_transformer_1.Type)(() => BillPaymentPageEntry_dto_1.BillPaymentPageEntryDto),
    __metadata("design:type", Array)
], BillPaymentEditPageResponseDto.prototype, "entries", void 0);
//# sourceMappingURL=BillPaymentEditPageResponse.dto.js.map