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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChromiumlyHtmlConvert = void 0;
const common_1 = require("@nestjs/common");
const path = require("path");
const fs_1 = require("fs");
const UrlConvert_1 = require("../../libs/chromiumly/UrlConvert");
const Chromiumly_1 = require("../../libs/chromiumly/Chromiumly");
const utils_1 = require("./utils");
const Document_1 = require("./models/Document");
let ChromiumlyHtmlConvert = class ChromiumlyHtmlConvert {
    constructor(documentModel) {
        this.documentModel = documentModel;
    }
    async writeTempHtmlFile(content) {
        const filename = `document-print-${Date.now()}.html`;
        const filePath = (0, utils_1.getPdfFilePath)(filename);
        await fs_1.promises.writeFile(filePath, content);
        await this.documentModel()
            .query()
            .insert({ key: filename, mimeType: 'text/html' });
        const cleanup = async () => {
            await fs_1.promises.unlink(filePath);
            await this.documentModel().query().where('key', filename).delete();
        };
        return [filename, cleanup];
    }
    async convert(html, properties, pdfFormat) {
        const [filename, cleanupTempFile] = await this.writeTempHtmlFile(html);
        const fileDir = (0, utils_1.getPdfFilesStorageDir)(filename);
        const url = path.join(Chromiumly_1.Chromiumly.GOTENBERG_DOCS_ENDPOINT, fileDir);
        const urlConverter = new UrlConvert_1.UrlConverter();
        const buffer = await urlConverter.convert({
            url,
            properties,
            pdfFormat,
        });
        await cleanupTempFile();
        return buffer;
    }
};
exports.ChromiumlyHtmlConvert = ChromiumlyHtmlConvert;
exports.ChromiumlyHtmlConvert = ChromiumlyHtmlConvert = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Document_1.Document.name)),
    __metadata("design:paramtypes", [Function])
], ChromiumlyHtmlConvert);
//# sourceMappingURL=ChromiumlyHtmlConvert.service.js.map