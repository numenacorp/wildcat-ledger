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
exports.GetPdfTemplateBrandingState = void 0;
const common_1 = require("@nestjs/common");
const GetOrganizationBrandingAttributes_service_1 = require("./GetOrganizationBrandingAttributes.service");
let GetPdfTemplateBrandingState = class GetPdfTemplateBrandingState {
    constructor(getOrgBrandingAttributes) {
        this.getOrgBrandingAttributes = getOrgBrandingAttributes;
    }
    async execute() {
        const brandingAttributes = await this.getOrgBrandingAttributes.execute();
        return brandingAttributes;
    }
};
exports.GetPdfTemplateBrandingState = GetPdfTemplateBrandingState;
exports.GetPdfTemplateBrandingState = GetPdfTemplateBrandingState = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetOrganizationBrandingAttributes_service_1.GetOrganizationBrandingAttributesService])
], GetPdfTemplateBrandingState);
//# sourceMappingURL=GetPdfTemplateBrandingState.service.js.map