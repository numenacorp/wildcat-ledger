"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GotenbergUtils = void 0;
const axios_1 = require("axios");
class GotenbergUtils {
    static assert(condition, message) {
        if (!condition) {
            throw new Error(message);
        }
    }
    static async fetch(endpoint, data) {
        try {
            const response = await new axios_1.Axios({
                headers: {
                    ...data.getHeaders(),
                },
                responseType: 'arraybuffer',
            }).post(endpoint, data);
            return response.data;
        }
        catch (error) {
            console.error(error);
        }
    }
}
exports.GotenbergUtils = GotenbergUtils;
//# sourceMappingURL=GotenbergUtils.js.map