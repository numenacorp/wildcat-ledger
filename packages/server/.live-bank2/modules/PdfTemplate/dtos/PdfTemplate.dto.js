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
exports.EditPdfTemplateDto = exports.CreatePdfTemplateDto = void 0;
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
class CreatePdfTemplateDto {
}
exports.CreatePdfTemplateDto = CreatePdfTemplateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_2.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePdfTemplateDto.prototype, "templateName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_2.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePdfTemplateDto.prototype, "resource", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_2.IsNotEmpty)(),
    __metadata("design:type", Object)
], CreatePdfTemplateDto.prototype, "attributes", void 0);
class EditPdfTemplateDto {
}
exports.EditPdfTemplateDto = EditPdfTemplateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_2.IsNotEmpty)(),
    __metadata("design:type", String)
], EditPdfTemplateDto.prototype, "templateName", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_2.IsNotEmpty)(),
    __metadata("design:type", Object)
], EditPdfTemplateDto.prototype, "attributes", void 0);
//# sourceMappingURL=PdfTemplate.dto.js.map