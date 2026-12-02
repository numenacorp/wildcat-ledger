"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UrlConverter = void 0;
const FormData = require("form-data");
const _types_1 = require("./_types");
const ConvertUtils_1 = require("./ConvertUtils");
const Converter_1 = require("./Converter");
const GotenbergUtils_1 = require("./GotenbergUtils");
class UrlConverter extends Converter_1.Converter {
    constructor() {
        super(_types_1.ChromiumRoute.URL);
    }
    async convert({ url, properties, pdfFormat, }) {
        try {
            const _url = new URL(url);
            const data = new FormData();
            if (pdfFormat) {
                data.append('pdfFormat', pdfFormat);
            }
            data.append('url', _url.href);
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
exports.UrlConverter = UrlConverter;
//# sourceMappingURL=UrlConvert.js.map