"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseFirstSheet = parseFirstSheet;
exports.extractSheetColumns = extractSheetColumns;
exports.parseSheetToJson = parseSheetToJson;
exports.parseSheetData = parseSheetData;
const XLSX = require("xlsx");
const lodash_1 = require("lodash");
function parseFirstSheet(buffer) {
    const workbook = XLSX.read(buffer, { type: 'buffer', raw: true });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    return worksheet;
}
function extractSheetColumns(worksheet) {
    const sheetCells = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    const sheetCols = (0, lodash_1.first)(sheetCells);
    return sheetCols.filter((col) => col);
}
function parseSheetToJson(worksheet) {
    return XLSX.utils.sheet_to_json(worksheet, {});
}
function parseSheetData(buffer) {
    const worksheet = parseFirstSheet(buffer);
    const columns = extractSheetColumns(worksheet);
    const data = parseSheetToJson(worksheet);
    return [data, columns];
}
//# sourceMappingURL=sheet_utils.js.map