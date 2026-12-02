"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesTaxLiabilitySummaryTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const AgingReport_1 = require("../AgingSummary/AgingReport");
const _constants_1 = require("./_constants");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class SalesTaxLiabilitySummaryTable extends (0, function_1.flow)(FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure)(AgingReport_1.AgingReport) {
    constructor(data, query, i18n) {
        super();
        this.taxRateTableRowMapper = (node) => {
            const columns = this.taxRateRowAccessor;
            const meta = {
                rowTypes: [_constants_1.IROW_TYPE.TaxRate],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.taxRatesTableRowsMapper = (nodes) => {
            return nodes.map(this.taxRateTableRowMapper);
        };
        this.taxRateTotalRowMapper = (node) => {
            const columns = this.taxRateTotalRowAccessors;
            const meta = {
                rowTypes: [_constants_1.IROW_TYPE.Total],
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.data = data;
        this.query = query;
        this.i18n = i18n;
    }
    get taxRateRowAccessor() {
        return [
            { key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_NAME, accessor: 'taxName' },
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_PERCENTAGE,
                accessor: 'taxPercentage.formattedAmount',
            },
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAXABLE_AMOUNT,
                accessor: 'taxableAmount.formattedAmount',
            },
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.COLLECTED_TAX,
                accessor: 'collectedTaxAmount.formattedAmount',
            },
            { key: 'taxAmount', accessor: 'taxAmount.formattedAmount' },
        ];
    }
    get taxRateTotalRowAccessors() {
        return [
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_NAME,
                value: this.i18n.t('sales_tax_liability_summary.total'),
            },
            { key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_PERCENTAGE, value: '' },
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAXABLE_AMOUNT,
                accessor: 'taxableAmount.formattedAmount',
            },
            {
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.COLLECTED_TAX,
                accessor: 'collectedTaxAmount.formattedAmount',
            },
            { key: 'taxAmount', accessor: 'taxAmount.formattedAmount' },
        ];
    }
    get taxRateTotalRow() {
        return this.taxRateTotalRowMapper(this.data.total);
    }
    get taxRatesRows() {
        return this.taxRatesTableRowsMapper(this.data.taxRates);
    }
    tableRows() {
        return (0, function_1.flow)((rows) => [...this.taxRatesRows, ...rows], (0, fp_1.unless)(lodash_1.isEmpty, (rows) => [...rows, this.taxRateTotalRow]))([]);
    }
    tableColumns() {
        return this.tableColumnsCellIndexing([
            {
                label: this.i18n.t('sales_tax_liability_summary.tax_name'),
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_NAME,
            },
            {
                label: this.i18n.t('sales_tax_liability_summary.tax_percentage'),
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_PERCENTAGE,
            },
            {
                label: this.i18n.t('sales_tax_liability_summary.taxable_amount'),
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAXABLE_AMOUNT,
            },
            {
                label: this.i18n.t('sales_tax_liability_summary.collected_tax'),
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.COLLECTED_TAX,
            },
            {
                label: this.i18n.t('sales_tax_liability_summary.tax_amount'),
                key: tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS.TAX_RATE,
            },
        ]);
    }
}
exports.SalesTaxLiabilitySummaryTable = SalesTaxLiabilitySummaryTable;
//# sourceMappingURL=SalesTaxLiabilitySummaryTable.js.map