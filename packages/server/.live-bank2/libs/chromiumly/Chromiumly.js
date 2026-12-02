"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chromiumly = void 0;
const _types_1 = require("./_types");
class Chromiumly {
    static get GOTENBERG_ENDPOINT() {
        return process.env.GOTENBERG_URL || '';
    }
    static get GOTENBERG_DOCS_ENDPOINT() {
        return process.env.GOTENBERG_DOCS_URL || '';
    }
}
exports.Chromiumly = Chromiumly;
Chromiumly.CHROMIUM_PATH = 'forms/chromium/convert';
Chromiumly.PDF_ENGINES_PATH = 'forms/pdfengines';
Chromiumly.LIBRE_OFFICE_PATH = 'forms/libreoffice';
Chromiumly.CHROMIUM_ROUTES = {
    url: _types_1.ChromiumRoute.URL,
    html: _types_1.ChromiumRoute.HTML,
    markdown: _types_1.ChromiumRoute.MARKDOWN,
};
Chromiumly.PDF_ENGINE_ROUTES = {
    merge: _types_1.PdfEngineRoute.MERGE,
};
Chromiumly.LIBRE_OFFICE_ROUTES = {
    convert: _types_1.LibreOfficeRoute.CONVERT,
};
//# sourceMappingURL=Chromiumly.js.map