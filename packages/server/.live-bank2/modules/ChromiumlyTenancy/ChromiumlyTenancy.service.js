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
exports.ChromiumlyTenancy = void 0;
const ChromiumlyHtmlConvert_service_1 = require("./ChromiumlyHtmlConvert.service");
const common_1 = require("@nestjs/common");
let ChromiumlyTenancy = class ChromiumlyTenancy {
    constructor(htmlConvert) {
        this.htmlConvert = htmlConvert;
    }
    convertHtmlContent(content, properties, pdfFormat) {
        const parsedProperties = {
            margins: { top: 0, bottom: 0, left: 0, right: 0 },
            ...properties,
        };
        return this.htmlConvert.convert(content, parsedProperties, pdfFormat);
    }
};
exports.ChromiumlyTenancy = ChromiumlyTenancy;
exports.ChromiumlyTenancy = ChromiumlyTenancy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ChromiumlyHtmlConvert_service_1.ChromiumlyHtmlConvert])
], ChromiumlyTenancy);
//# sourceMappingURL=ChromiumlyTenancy.service.js.map