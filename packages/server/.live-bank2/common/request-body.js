"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyRequestBodyLimit = exports.DEFAULT_REQUEST_BODY_LIMIT = void 0;
exports.DEFAULT_REQUEST_BODY_LIMIT = '20mb';
const applyRequestBodyLimit = (app, prefix) => {
    const { json } = require(require.resolve('express', {
        paths: [require.resolve('@nestjs/platform-express')],
    }));
    const parse = json({
        limit: process.env.REQUEST_BODY_LIMIT || exports.DEFAULT_REQUEST_BODY_LIMIT,
        verify: (request, _response, buffer) => {
            request.rawBody = buffer;
        },
    });
    app.use(prefix, function ledgerJsonBody(request, response, next) {
        parse(request, response, next);
    });
};
exports.applyRequestBodyLimit = applyRequestBodyLimit;
//# sourceMappingURL=request-body.js.map