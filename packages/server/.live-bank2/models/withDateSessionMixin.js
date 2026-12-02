"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withDateSessionMixin = void 0;
const moment = require("moment");
const withDateSessionMixin = (BaseModel) => {
    return class DateSession extends BaseModel {
        constructor(...args) {
            super(...args);
        }
        get timestamps() {
            return [];
        }
        $beforeUpdate(opt, context) {
            const maybePromise = super.$beforeUpdate(opt, context);
            return Promise.resolve(maybePromise).then(() => {
                const key = this.timestamps[1];
                if (key && !this[key]) {
                    this[key] = moment().format('YYYY/MM/DD HH:mm:ss');
                }
            });
        }
        $beforeInsert(context) {
            const maybePromise = super.$beforeInsert(context);
            return Promise.resolve(maybePromise).then(() => {
                const key = this.timestamps[0];
                if (key && !this[key]) {
                    this[key] = moment().format('YYYY/MM/DD HH:mm:ss');
                }
            });
        }
    };
};
exports.withDateSessionMixin = withDateSessionMixin;
//# sourceMappingURL=withDateSessionMixin.js.map