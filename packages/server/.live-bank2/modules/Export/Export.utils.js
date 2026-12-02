"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertAcceptFormatToFormat = void 0;
const http_constants_1 = require("../../common/constants/http.constants");
const common_1 = require("./common");
const convertAcceptFormatToFormat = (accept) => {
    switch (accept) {
        default:
        case http_constants_1.ACCEPT_TYPE.APPLICATION_CSV:
            return common_1.ExportFormat.Csv;
        case http_constants_1.ACCEPT_TYPE.APPLICATION_PDF:
            return common_1.ExportFormat.Pdf;
        case http_constants_1.ACCEPT_TYPE.APPLICATION_XLSX:
            return common_1.ExportFormat.Xlsx;
    }
};
exports.convertAcceptFormatToFormat = convertAcceptFormatToFormat;
//# sourceMappingURL=Export.utils.js.map