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
exports.ExportPdf = void 0;
const common_1 = require("@nestjs/common");
const ChromiumlyTenancy_service_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.service");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const utils_1 = require("./utils");
let ExportPdf = class ExportPdf {
    constructor(chromiumlyTenancy) {
        this.chromiumlyTenancy = chromiumlyTenancy;
    }
    async pdf(columns, data, sheetTitle = '', sheetDescription = '') {
        const rows = (0, utils_1.mapPdfRows)(columns, data);
        const htmlContent = (0, pdf_templates_1.renderExportResourceTableTemplateHtml)({
            table: { rows, columns },
            sheetTitle,
            sheetDescription,
        });
        return this.chromiumlyTenancy.convertHtmlContent(htmlContent, {
            margins: { top: 0.2, bottom: 0.2, left: 0.2, right: 0.2 },
            landscape: true,
        });
    }
};
exports.ExportPdf = ExportPdf;
exports.ExportPdf = ExportPdf = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy])
], ExportPdf);
//# sourceMappingURL=ExportPdf.js.map