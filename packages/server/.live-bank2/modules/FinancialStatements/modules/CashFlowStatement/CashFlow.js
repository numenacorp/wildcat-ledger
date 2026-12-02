"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashFlowStatement = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const mathjs = require("mathjs");
const moment = require("moment");
const Cashflow_types_1 = require("./Cashflow.types");
const schema_1 = require("./schema");
const accounts_1 = require("../../../../constants/accounts");
const CashFlowDatePeriods_1 = require("./CashFlowDatePeriods");
const constants_1 = require("./constants");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const Report_types_1 = require("../../types/Report.types");
const transform_to_map_by_1 = require("../../../../utils/transform-to-map-by");
const accum_sum_1 = require("../../../../utils/accum-sum");
const CashflowStatementBase_1 = require("./CashflowStatementBase");
const fp_1 = require("../../../../common/fp");
class CashFlowStatement extends (0, function_1.flow)(CashFlowDatePeriods_1.CashFlowStatementDatePeriods, FinancialSheetStructure_1.FinancialSheetStructure)(CashflowStatementBase_1.CashflowStatementBase) {
    constructor(accounts, ledger, cashLedger, netIncomeLedger, query, i18n, meta) {
        super();
        this.sectionsByIds = {};
        this.netIncomeSectionMapper = (nodeSchema) => {
            const netIncome = this.getAccountsNetIncome();
            const node = {
                id: nodeSchema.id,
                label: this.i18n.t(nodeSchema.label),
                total: this.getAmountMeta(netIncome),
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.NET_INCOME,
            };
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocPeriodsToNetIncomeNode)(node);
        };
        this.accountMetaMapper = (relation, account) => {
            const getClosingBalance = (id) => this.ledger.whereAccountId(id).getClosingBalance();
            const closingBalance = this.amountAdjustment(relation.direction, getClosingBalance(account.id));
            const node = {
                id: account.id,
                code: account.code,
                label: account.name,
                accountType: account.accountType,
                adjustmentType: relation.direction,
                total: this.getAmountMeta(closingBalance),
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNT,
            };
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocPeriodsToAccountNode)(node);
        };
        this.getAccountsBySchemaRelation = (relation) => {
            const accounts = (0, lodash_1.defaultTo)(this.accountByTypeMap.get(relation.type), []);
            return accounts.map((account) => this.accountMetaMapper(relation, account));
        };
        this.getAccountsBySchemaRelations = (relations) => {
            return relations.flatMap((relation) => this.getAccountsBySchemaRelation(relation));
        };
        this.getAccountsMetaTotal = (accounts) => {
            return (0, lodash_1.sumBy)(accounts, 'total.amount');
        };
        this.accountsSectionParser = (sectionSchema) => {
            const { accountsRelations } = sectionSchema;
            const accounts = this.getAccountsBySchemaRelations(accountsRelations);
            const accountsTotal = this.getAccountsMetaTotal(accounts);
            const total = this.getTotalAmountMeta(accountsTotal);
            const node = {
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS,
                id: sectionSchema.id,
                label: this.i18n.t(sectionSchema.label),
                footerLabel: sectionSchema.footerLabel,
                children: accounts,
                total,
            };
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocPeriodsToAggregateNode)(node);
        };
        this.isSchemaSectionType = (type) => (section) => {
            return type === section.sectionType;
        };
        this.regularSectionParser = (children) => (schemaSection) => {
            const node = {
                id: schemaSection.id,
                label: this.i18n.t(schemaSection.label),
                footerLabel: this.i18n.t(schemaSection.footerLabel),
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE,
                children,
            };
            return (0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE), this.assocRegularSectionTotal)((0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE), (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocPeriodsToAggregateNode))(node));
        };
        this.transformSectionsToMap = (sections) => {
            return this.reduceNodesDeep(sections, (acc, section) => {
                if (section.id) {
                    acc[`${section.id}`] = section;
                }
                return acc;
            }, {});
        };
        this.sectionsMapToTotal = (mappedSections) => {
            return (0, lodash_1.mapValues)(mappedSections, (node) => (0, lodash_1.get)(node, 'total.amount') || 0);
        };
        this.evaluateEquation = (equation, scope) => {
            return mathjs.evaluate(equation, scope);
        };
        this.totalEquationSectionParser = (accumulatedSections, sectionSchema) => {
            const mappedSectionsById = this.transformSectionsToMap(accumulatedSections);
            const nodesTotalById = this.sectionsMapToTotal(mappedSectionsById);
            const total = this.evaluateEquation(sectionSchema.equation, nodesTotalById);
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), (node) => this.assocTotalEquationDatePeriods(mappedSectionsById, sectionSchema.equation, node))({
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.TOTAL,
                id: sectionSchema.id,
                label: this.i18n.t(sectionSchema.label),
                total: this.getTotalAmountMeta(total),
            });
        };
        this.beginningCashFrom = (fromDate) => {
            return moment(fromDate).subtract(1, 'days').toDate();
        };
        this.cashAccountMetaMapper = (relation, account) => {
            const cashToDate = this.beginningCashFrom(this.query.fromDate);
            const closingBalance = this.cashLedger
                .whereToDate(cashToDate)
                .whereAccountId(account.id)
                .getClosingBalance();
            const node = {
                id: account.id,
                code: account.code,
                label: account.name,
                accountType: account.accountType,
                adjustmentType: relation.direction,
                total: this.getAmountMeta(closingBalance),
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNT,
            };
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocCashAtBeginningAccountDatePeriods)(node);
        };
        this.getCashAccountsBySchemaRelation = (relation) => {
            const accounts = this.accountByTypeMap.get(relation.type) || [];
            return accounts.map((account) => this.cashAccountMetaMapper(relation, account));
        };
        this.getCashAccountsBySchemaRelations = (relations) => {
            return relations
                .map((relation) => this.getCashAccountsBySchemaRelation(relation))
                .flat();
        };
        this.cashAtBeginningSectionParser = (nodeSchema) => {
            const { accountsRelations } = nodeSchema;
            const children = this.getCashAccountsBySchemaRelations(accountsRelations);
            const total = this.getAccountsMetaTotal(children);
            const node = {
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.CASH_AT_BEGINNING,
                id: nodeSchema.id,
                label: this.i18n.t(nodeSchema.label),
                children,
                total: this.getTotalAmountMeta(total),
            };
            return (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), this.assocCashAtBeginningDatePeriods)(node);
        };
        this.schemaSectionParser = (schemaNode, children) => {
            return (0, function_1.flow)((0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE), this.regularSectionParser(children)), (0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.CASH_AT_BEGINNING), this.cashAtBeginningSectionParser), (0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.NET_INCOME), this.netIncomeSectionMapper), (0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS), this.accountsSectionParser))(schemaNode);
        };
        this.schemaSectionTotalParser = (section, key, parentValue, context, accumulatedSections) => {
            return (0, fp_1.when)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.TOTAL), () => this.totalEquationSectionParser(accumulatedSections, section))(section);
        };
        this.schemaSectionsParser = (schema) => {
            return this.mapNodesDeepReverse(schema, this.schemaSectionParser);
        };
        this.assocRegularSectionTotal = (section) => {
            const total = this.getAccountsMetaTotal(section.children);
            return (0, fp_1.assoc)('total', this.getTotalAmountMeta(total), section);
        };
        this.totalSectionsParser = (sections) => {
            return this.reduceNodesDeep(sections, (acc, value, key, parentValue, context) => {
                (0, lodash_1.set)(acc, context.path, this.schemaSectionTotalParser(value, key, parentValue, context, acc));
                return acc;
            }, []);
        };
        this.isSectionHasChildren = (section) => {
            return !(0, lodash_1.isEmpty)(section.children);
        };
        this.isSectionNoneZero = (section) => {
            return section.total.amount !== 0;
        };
        this.isAccountsSectionHasChildren = (section) => {
            return (0, fp_1.ifElse)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS), this.isSectionHasChildren, (0, function_1.constant)(true))(section);
        };
        this.isAccountLeafNoneZero = (section) => {
            return (0, fp_1.ifElse)(this.isSchemaSectionType(Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNT), this.isSectionNoneZero, (0, function_1.constant)(true))(section);
        };
        this.filterNoneZeroAccountsLeafs = (sections) => {
            return this.filterNodesDeep(sections, this.isAccountLeafNoneZero);
        };
        this.filterNoneChildrenSections = (sections) => {
            return this.filterNodesDeep(sections, this.isAccountsSectionHasChildren);
        };
        this.filterReportData = (sections) => {
            return (0, function_1.flow)(this.filterNoneZeroAccountsLeafs, this.filterNoneChildrenSections)(sections);
        };
        this.schemaParser = (schema) => {
            return (0, function_1.flow)(this.schemaSectionsParser, this.totalSectionsParser, (0, fp_1.when)((0, function_1.constant)(this.query.noneTransactions || this.query.noneZero), this.filterReportData))(schema);
        };
        this.reportData = () => {
            return this.schemaParser((0, lodash_1.cloneDeep)(schema_1.CASH_FLOW_SCHEMA));
        };
        this.baseCurrency = meta.baseCurrency;
        this.i18n = i18n;
        this.ledger = ledger;
        this.cashLedger = cashLedger;
        this.netIncomeLedger = netIncomeLedger;
        this.accountByTypeMap = (0, transform_to_map_by_1.transformToMapBy)(accounts, 'accountType');
        this.accountsByRootType = (0, transform_to_map_by_1.transformToMapBy)(accounts, 'accountRootType');
        this.query = query;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.dateRangeSet = [];
        this.comparatorDateType =
            query.displayColumnsType === 'total' ? 'day' : query.displayColumnsBy;
        this.initDateRangeCollection();
    }
    getAccountsNetIncome() {
        const incomeAccountsIds = this.getAccountsIdsByType(accounts_1.ACCOUNT_ROOT_TYPE.INCOME);
        const expenseAccountsIds = this.getAccountsIdsByType(accounts_1.ACCOUNT_ROOT_TYPE.EXPENSE);
        const incomeClosingBalance = (0, accum_sum_1.accumSum)(incomeAccountsIds, (id) => this.netIncomeLedger.whereAccountId(id).getClosingBalance());
        const expenseClosingBalance = (0, accum_sum_1.accumSum)(expenseAccountsIds, (id) => this.netIncomeLedger.whereAccountId(id).getClosingBalance());
        const netIncome = incomeClosingBalance - expenseClosingBalance;
        return netIncome;
    }
}
exports.CashFlowStatement = CashFlowStatement;
//# sourceMappingURL=CashFlow.js.map