"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const app_1 = require("./app");
const auth_1 = require("./auth");
const system_database_1 = require("./system-database");
const tenant_database_1 = require("./tenant-database");
const signup_1 = require("./signup");
const gotenberg_1 = require("./gotenberg");
const plaid_1 = require("./plaid");
const s3_1 = require("./s3");
const open_exchange_1 = require("./open-exchange");
const posthog_1 = require("./posthog");
const stripe_payment_1 = require("./stripe-payment");
const stripe_billing_1 = require("./stripe-billing");
const signup_confirmation_1 = require("./signup-confirmation");
const signup_restrictions_1 = require("./signup-restrictions");
const jwt_1 = require("./jwt");
const google_1 = require("./google");
const mail_1 = require("./mail");
const sms_1 = require("./sms");
const loops_1 = require("./loops");
const bankfeed_1 = require("./bankfeed");
const throttle_1 = require("./throttle");
const cloud_1 = require("./cloud");
const redis_1 = require("./redis");
const queue_1 = require("./queue");
const bull_board_1 = require("./bull-board");
const clickhouse_1 = require("./clickhouse");
exports.config = [
    app_1.default,
    auth_1.default,
    system_database_1.default,
    cloud_1.default,
    tenant_database_1.default,
    signup_1.default,
    gotenberg_1.default,
    plaid_1.default,
    s3_1.default,
    open_exchange_1.default,
    posthog_1.default,
    stripe_payment_1.default,
    stripe_billing_1.default,
    signup_confirmation_1.default,
    signup_restrictions_1.default,
    jwt_1.default,
    google_1.default,
    mail_1.default,
    sms_1.default,
    loops_1.default,
    bankfeed_1.default,
    throttle_1.default,
    redis_1.default,
    queue_1.default,
    bull_board_1.default,
    clickhouse_1.default,
];
//# sourceMappingURL=index.js.map