"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENV_FILE_PATHS = void 0;
const path_1 = require("path");
const SERVER_ENV_FILE_PATH = (0, path_1.join)(__dirname, '../../../.env');
const ROOT_ENV_FILE_PATH = (0, path_1.join)(__dirname, '../../../../../.env');
exports.ENV_FILE_PATHS = [SERVER_ENV_FILE_PATH, ROOT_ENV_FILE_PATH];
//# sourceMappingURL=env.js.map