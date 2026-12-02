"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPdfFilePath = exports.getPdfFilesStorageDir = exports.PDF_FILE_EXPIRE_IN = exports.PDF_FILE_SUB_DIR = void 0;
const path = require("path");
exports.PDF_FILE_SUB_DIR = '/pdf';
exports.PDF_FILE_EXPIRE_IN = 40;
const getPdfFilesStorageDir = (filename) => {
    return path.join(exports.PDF_FILE_SUB_DIR, filename);
};
exports.getPdfFilesStorageDir = getPdfFilesStorageDir;
const getPdfFilePath = (filename) => {
    const storageDir = (0, exports.getPdfFilesStorageDir)(filename);
    return path.join(global.__public_dirname, storageDir);
};
exports.getPdfFilePath = getPdfFilePath;
//# sourceMappingURL=utils.js.map