"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HtmlConverter = void 0;
const fs_1 = require("fs");
const FormData = require("form-data");
const GotenbergUtils_1 = require("./GotenbergUtils");
const _types_1 = require("./_types");
const ConvertUtils_1 = require("./ConvertUtils");
const Converter_1 = require("./Converter");
class HtmlConverter extends Converter_1.Converter {
    constructor() {
        super(_types_1.ChromiumRoute.HTML);
    }
    async convert({ html, properties, pdfFormat, }) {
        try {
            await fs_1.promises.access(html, fs_1.constants.R_OK);
            const data = new FormData();
            if (pdfFormat) {
                data.append('pdfFormat', pdfFormat);
            }
            data.append('index.html', (0, fs_1.createReadStream)(html));
            if (properties) {
                ConvertUtils_1.ConverterUtils.injectPageProperties(data, properties);
            }
            return GotenbergUtils_1.GotenbergUtils.fetch(this.endpoint, data);
        }
        catch (error) {
            throw error;
        }
    }
}
exports.HtmlConverter = HtmlConverter;
//# sourceMappingURL=HTMLConvert.js.map