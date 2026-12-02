"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiCommonHeaders = ApiCommonHeaders;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function ApiCommonHeaders() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiHeader)({
        name: 'Authorization',
        description: "Value must be 'Bearer <token>' where <token> is an API key prefixed with 'bc_' or a JWT token.",
        schema: { type: 'string', example: 'Bearer bc_1234567890abcdef' },
        required: true,
    }), (0, swagger_1.ApiHeader)({
        name: 'organization-id',
        description: 'Required if Authorization is a JWT token. The organization ID to operate within.',
        required: true,
    }));
}
//# sourceMappingURL=ApiCommonHeaders.js.map