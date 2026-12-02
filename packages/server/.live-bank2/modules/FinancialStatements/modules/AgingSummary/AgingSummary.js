"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgingSummaryReport = void 0;
const lodash_1 = require("lodash");
const AgingReport_1 = require("./AgingReport");
class AgingSummaryReport extends AgingReport_1.AgingReport {
    constructor() {
        super(...arguments);
        this.agingPeriods = [];
    }
    getInitialAgingPeriodsTotal() {
        return this.agingPeriods.map((agingPeriod) => ({
            ...agingPeriod,
            total: this.formatAmount(0),
        }));
    }
    getContactAgingPeriods(contactId) {
        const unpaidInvoices = this.getUnpaidInvoicesByContactId(contactId);
        const initialAgingPeriods = this.getInitialAgingPeriodsTotal();
        return unpaidInvoices.reduce((agingPeriods, unpaidInvoice) => {
            const newAgingPeriods = this.getContactAgingDueAmount(agingPeriods, unpaidInvoice.dueAmountLocal, unpaidInvoice.overdueDays);
            return newAgingPeriods;
        }, initialAgingPeriods);
    }
    getContactAgingDueAmount(agingPeriods, dueAmount, overdueDays) {
        const newAgingPeriods = agingPeriods.map((agingPeriod) => {
            const isInAgingPeriod = agingPeriod.beforeDays <= overdueDays &&
                (!agingPeriod.toDays || overdueDays <= agingPeriod.toDays);
            const total = isInAgingPeriod
                ? agingPeriod.total.amount + dueAmount
                : agingPeriod.total.amount;
            return {
                ...agingPeriod,
                total: this.formatAmount(total),
            };
        });
        return newAgingPeriods;
    }
    formatAmount(amount, settings = {}) {
        return {
            amount,
            formattedAmount: this.formatNumber(amount, settings),
            currencyCode: this.baseCurrency,
        };
    }
    formatTotalAmount(amount, settings = {}) {
        return this.formatAmount(amount, {
            money: true,
            excerptZero: false,
            ...settings,
        });
    }
    getTotalAgingPeriodByIndex(contactsAgingPeriods, index) {
        return this.contacts.reduce((acc, _contact) => {
            const totalPeriod = contactsAgingPeriods[index]
                ? contactsAgingPeriods[index].total
                : 0;
            return acc + totalPeriod;
        }, 0);
    }
    getUnpaidInvoicesByContactId(contactId) {
        return (0, lodash_1.defaultTo)(this.overdueInvoicesByContactId[contactId], []);
    }
    getTotalAgingPeriods(contactsAgingPeriods) {
        return this.agingPeriods.map((agingPeriod, index) => {
            const total = (0, lodash_1.sumBy)(contactsAgingPeriods, (summary) => {
                const aging = summary.aging[index];
                if (!aging) {
                    return 0;
                }
                return aging.total.amount;
            });
            return {
                ...agingPeriod,
                total: this.formatTotalAmount(total),
            };
        });
    }
    getCurrentInvoicesByContactId(contactId) {
        return (0, lodash_1.get)(this.currentInvoicesByContactId, contactId, []);
    }
    getContactCurrentTotal(contactId) {
        const currentInvoices = this.getCurrentInvoicesByContactId(contactId);
        return (0, lodash_1.sumBy)(currentInvoices, (invoice) => invoice.dueAmountLocal);
    }
    getTotalCurrent(contactsSummaries) {
        return (0, lodash_1.sumBy)(contactsSummaries, (summary) => summary.current.amount);
    }
    getAgingPeriodsTotal(agingPeriods) {
        return (0, lodash_1.sumBy)(agingPeriods, (period) => period.total.amount);
    }
    getTotalContactsTotals(contactsSummaries) {
        return (0, lodash_1.sumBy)(contactsSummaries, (summary) => summary.total.amount);
    }
}
exports.AgingSummaryReport = AgingSummaryReport;
//# sourceMappingURL=AgingSummary.js.map