"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionPeriod = void 0;
const moment = require("moment");
class SubscriptionPeriod {
    constructor(interval = 'month', count, start) {
        this.interval = interval;
        this.count = count;
        this.start = start;
        if (!start) {
            this.start = moment().toDate();
        }
        if (count === Infinity) {
            this.end = null;
        }
        else {
            this.end = moment(start).add(count, interval).toDate();
        }
    }
    getStartDate() {
        return this.start;
    }
    getEndDate() {
        return this.end;
    }
    getInterval() {
        return this.interval;
    }
    getIntervalCount() {
        return this.count;
    }
}
exports.SubscriptionPeriod = SubscriptionPeriod;
//# sourceMappingURL=SubscriptionPeriod.js.map