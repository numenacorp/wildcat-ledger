"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImportFileMulterOptions = exports.ALLOWED_SHEET_MIMES = exports.getImportsStoragePath = void 0;
exports.allowSheetExtensions = allowSheetExtensions;
exports.validateImportFileMagicBytes = validateImportFileMagicBytes;
const Multer = require("multer");
const path = require("path");
const file_type_1 = require("file-type");
const ServiceError_1 = require("../Items/ServiceError");
const getImportsStoragePath = () => {
    return path.join(global.__static_dirname, `/imports`);
};
exports.getImportsStoragePath = getImportsStoragePath;
exports.ALLOWED_SHEET_MIMES = new Set([
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);
function allowSheetExtensions(req, file, cb) {
    if (!exports.ALLOWED_SHEET_MIMES.has(file.mimetype)) {
        cb(new ServiceError_1.ServiceError('IMPORTED_FILE_EXTENSION_INVALID'));
        return;
    }
    cb(null, true);
}
async function validateImportFileMagicBytes(buffer) {
    const detected = await (0, file_type_1.fromBuffer)(buffer);
    if (!detected)
        return;
    if (!exports.ALLOWED_SHEET_MIMES.has(detected.mime)) {
        throw new ServiceError_1.ServiceError('IMPORTED_FILE_EXTENSION_INVALID');
    }
}
const storage = Multer.diskStorage({
    destination: function (req, file, cb) {
        const path = (0, exports.getImportsStoragePath)();
        cb(null, path);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix);
    },
});
exports.uploadImportFileMulterOptions = {
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: allowSheetExtensions,
};
//# sourceMappingURL=ImportMulter.utils.js.map