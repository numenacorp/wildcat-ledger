"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const parse_boolean_1 = require("../../utils/parse-boolean");
exports.default = (0, config_1.registerAs)('bullBoard', () => ({
    enabled: (0, parse_boolean_1.parseBoolean)(process.env.BULL_BOARD_ENABLED, false),
    username: process.env.BULL_BOARD_USERNAME,
    password: process.env.BULL_BOARD_PASSWORD,
}));
//# sourceMappingURL=bull-board.js.map