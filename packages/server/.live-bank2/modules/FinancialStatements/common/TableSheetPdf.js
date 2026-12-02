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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TableSheetPdf = exports.NegativeAmountPdfCss = void 0;
const FinancialTableStructure_1 = require("./FinancialTableStructure");
const utils_1 = require("../utils");
const common_1 = require("@nestjs/common");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const utils_2 = require("@bigcapital/utils");
exports.NegativeAmountPdfCss = 'table tbody tr td.is-negative-amount { color: #ac2f33; }';
const TEXT_COLUMN_KEYS = new Set([
    'date',
    'account',
    'account_name',
    'account_code',
    'reference_type',
    'reference_number',
    'ref_type',
    'description',
    'transaction_type',
    'transaction_number',
    'transaction_id',
    'transactionType',
    'transactionNumber',
]);
const isNegativeAmountCell = (cell, index) => index > 0 && !TEXT_COLUMN_KEYS.has(cell.key) && (0, utils_2.isNegativeAmount)(cell.value);
let TableSheetPdf = class TableSheetPdf {
    constructor(chromiumlyTenancy) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.tablePdfColumns = (columns) => {
            return columns;
        };
        this.tablePdfRows = (rows) => {
            const flatNestedTreeRows = (rows) => FinancialTableStructure_1.FinancialTableStructure.flatNestedTree(rows, {
                nestedPrefix: '<span style="padding-left: 15px;"></span>',
            });
            return (0, utils_1.tableClassNames)(flatNestedTreeRows(rows));
        };
    }
    async convertToPdf(table, organizationName, sheetName, sheetDate, customCSS, showNegativeInRed) {
        const columns = this.tablePdfColumns(table.columns);
        const rows = this.tablePdfRows(table.rows);
        const landscape = columns.length > 4;
        const markNegatives = showNegativeInRed === true;
        const htmlContent = (0, pdf_templates_1.renderFinancialSheetTemplateHtml)({
            organizationName,
            sheetName,
            sheetDate,
            table: {
                columns: columns.map((col) => ({
                    key: col.key,
                    label: col.label,
                    style: col.style,
                })),
                rows: rows.map((row) => ({
                    cells: markNegatives
                        ? row.cells.map((cell, index) => isNegativeAmountCell(cell, index)
                            ? { ...cell, classNames: 'is-negative-amount' }
                            : cell)
                        : row.cells,
                    classNames: row.classNames.join(' '),
                })),
            },
            customCSS: markNegatives
                ? [customCSS, exports.NegativeAmountPdfCss].filter(Boolean).join('\n')
                : customCSS,
        });
        return this.chromiumlyTenancy.convertHtmlContent(htmlContent, {
            margins: { top: 0, bottom: 0, left: 0, right: 0 },
            landscape,
        });
    }
};
exports.TableSheetPdf = TableSheetPdf;
exports.TableSheetPdf = TableSheetPdf = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy])
], TableSheetPdf);
//# sourceMappingURL=TableSheetPdf.js.map