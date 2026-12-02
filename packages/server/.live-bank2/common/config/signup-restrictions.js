"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cast_comma_list_envvar_Array_1 = require("../../utils/cast-comma-list-envvar-Array");
const parse_boolean_1 = require("../../utils/parse-boolean");
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('signupRestrictions', () => ({
    disabled: (0, parse_boolean_1.parseBoolean)(process.env.SIGNUP_DISABLED, false),
    allowedDomains: (0, cast_comma_list_envvar_Array_1.castCommaListEnvVarToArray)(process.env.SIGNUP_ALLOWED_DOMAINS),
    allowedEmails: (0, cast_comma_list_envvar_Array_1.castCommaListEnvVarToArray)(process.env.SIGNUP_ALLOWED_EMAILS),
}));
//# sourceMappingURL=signup-restrictions.js.map