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
exports.PaymentReceiveEditPageResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const PaymentReceivedResponse_dto_1 = require("./PaymentReceivedResponse.dto");
const PaymentReceivePageEntry_dto_1 = require("./PaymentReceivePageEntry.dto");
class PaymentReceiveEditPageResponseDto {
}
exports.PaymentReceiveEditPageResponseDto = PaymentReceiveEditPageResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment received details',
        type: PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto,
    }),
    (0, class_transformer_1.Type)(() => PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto),
    __metadata("design:type", PaymentReceivedResponse_dto_1.PaymentReceivedResponseDto)
], PaymentReceiveEditPageResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The receivable invoice entries',
        type: [PaymentReceivePageEntry_dto_1.PaymentReceivePageEntryDto],
    }),
    (0, class_transformer_1.Type)(() => PaymentReceivePageEntry_dto_1.PaymentReceivePageEntryDto),
    __metadata("design:type", Array)
], PaymentReceiveEditPageResponseDto.prototype, "entries", void 0);
//# sourceMappingURL=PaymentReceiveEditPageResponse.dto.js.map