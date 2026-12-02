"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const moment = require("moment");
moment.prototype.toMySqlDateTime = function () {
    return this.format('YYYY-MM-DD HH:mm:ss');
};
//# sourceMappingURL=moment-mysql.js.map