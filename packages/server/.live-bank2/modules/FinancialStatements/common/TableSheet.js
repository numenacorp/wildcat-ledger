"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TableSheet = void 0;
const xlsx = require("xlsx");
const FinancialTableStructure_1 = require("./FinancialTableStructure");
class TableSheet {
    constructor(table) {
        this.computeXlsxColumnsWidths = (rows) => {
            const cols = [{ wch: 60 }];
            this.columns.map((column) => {
                cols.push({ wch: column.length });
            });
            rows.forEach((row) => {
                const entries = Object.entries(row);
                entries.forEach(([key, value]) => {
                    if (cols[key]) {
                        cols[key].wch = Math.max(cols[key].wch, String(value).length);
                    }
                    else {
                        cols[key] = { wch: String(value).length };
                    }
                });
            });
            return cols;
        };
        this.table = table;
    }
    get columns() {
        return this.table.columns.map((col) => col.label);
    }
    get columnsAccessors() {
        return this.table.columns.map((col, index) => {
            return `${index}`;
        });
    }
    get rows() {
        const computedRows = FinancialTableStructure_1.FinancialTableStructure.flatNestedTree(this.table.rows);
        return computedRows.map((row) => {
            const entries = row.cells.map((cell, index) => {
                return [`${index}`, cell.value];
            });
            return Object.fromEntries(entries);
        });
    }
    convertToCSV() {
        const headers = this.columns;
        const worksheet = xlsx.utils.json_to_sheet(this.rows, {
            header: this.columnsAccessors,
        });
        xlsx.utils.sheet_add_aoa(worksheet, [headers], { origin: 'A1' });
        const csvOutput = xlsx.utils.sheet_to_csv(worksheet);
        return csvOutput;
    }
    convertToXLSX() {
        const workbook = xlsx.utils.book_new();
        const worksheet = xlsx.utils.json_to_sheet(this.rows, {
            header: this.columnsAccessors,
        });
        xlsx.utils.sheet_add_aoa(worksheet, [this.columns], {
            origin: 'A1',
        });
        worksheet['!cols'] = this.computeXlsxColumnsWidths(this.rows);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        return workbook;
    }
    convertToBuffer(workbook, fileType) {
        return xlsx.write(workbook, {
            type: 'buffer',
            bookType: fileType,
            cellStyles: true,
        });
    }
}
exports.TableSheet = TableSheet;
//# sourceMappingURL=TableSheet.js.map