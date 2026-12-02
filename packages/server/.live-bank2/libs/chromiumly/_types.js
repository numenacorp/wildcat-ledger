"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibreOfficeRoute = exports.PdfEngineRoute = exports.ChromiumRoute = exports.PdfFormat = void 0;
var PdfFormat;
(function (PdfFormat) {
    PdfFormat["A_1a"] = "PDF/A-1a";
    PdfFormat["A_2b"] = "PDF/A-2b";
    PdfFormat["A_3b"] = "PDF/A-3b";
})(PdfFormat || (exports.PdfFormat = PdfFormat = {}));
var ChromiumRoute;
(function (ChromiumRoute) {
    ChromiumRoute["URL"] = "url";
    ChromiumRoute["HTML"] = "html";
    ChromiumRoute["MARKDOWN"] = "markdown";
})(ChromiumRoute || (exports.ChromiumRoute = ChromiumRoute = {}));
var PdfEngineRoute;
(function (PdfEngineRoute) {
    PdfEngineRoute["MERGE"] = "merge";
})(PdfEngineRoute || (exports.PdfEngineRoute = PdfEngineRoute = {}));
var LibreOfficeRoute;
(function (LibreOfficeRoute) {
    LibreOfficeRoute["CONVERT"] = "convert";
})(LibreOfficeRoute || (exports.LibreOfficeRoute = LibreOfficeRoute = {}));
//# sourceMappingURL=_types.js.map