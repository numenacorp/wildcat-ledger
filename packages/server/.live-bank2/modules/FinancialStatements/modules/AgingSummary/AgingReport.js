"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgingReport = void 0;
const moment = require("moment");
const FinancialSheet_1 = require("../../common/FinancialSheet");
class AgingReport extends FinancialSheet_1.FinancialSheet {
    agingRangePeriods(asDay, agingDaysBefore, agingPeriodsFreq) {
        const totalAgingDays = agingDaysBefore * agingPeriodsFreq;
        const startAging = moment(asDay).startOf('day');
        const endAging = startAging
            .clone()
            .subtract(totalAgingDays, 'days')
            .endOf('day');
        const agingPeriods = [];
        const startingAging = startAging.clone();
        let beforeDays = 1;
        let toDays = 0;
        while (startingAging > endAging) {
            const currentAging = startingAging.clone();
            startingAging.subtract(agingDaysBefore, 'days').endOf('day');
            toDays += agingDaysBefore;
            agingPeriods.push({
                fromPeriod: moment(currentAging).format('YYYY-MM-DD'),
                toPeriod: moment(startingAging).format('YYYY-MM-DD'),
                beforeDays: beforeDays === 1 ? 0 : beforeDays,
                toDays: toDays,
                ...(startingAging.valueOf() === endAging.valueOf()
                    ? {
                        toPeriod: null,
                        toDays: null,
                    }
                    : {}),
            });
            beforeDays += agingDaysBefore;
        }
        return agingPeriods;
    }
}
exports.AgingReport = AgingReport;
//# sourceMappingURL=AgingReport.js.map