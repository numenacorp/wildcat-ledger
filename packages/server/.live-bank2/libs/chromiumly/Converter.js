"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Converter = void 0;
const Chromiumly_1 = require("./Chromiumly");
class Converter {
    constructor(route) {
        this.endpoint = `${Chromiumly_1.Chromiumly.GOTENBERG_ENDPOINT}/${Chromiumly_1.Chromiumly.CHROMIUM_PATH}/${Chromiumly_1.Chromiumly.CHROMIUM_ROUTES[route]}`;
    }
}
exports.Converter = Converter;
//# sourceMappingURL=Converter.js.map