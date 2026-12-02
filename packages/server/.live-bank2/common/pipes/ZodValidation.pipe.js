"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZodValidationPipe = void 0;
const common_1 = require("@nestjs/common");
class ZodValidationPipe {
    constructor(schema) {
        this.schema = schema;
    }
    transform(value, _metadata) {
        try {
            const parsedValue = this.schema.parse(value);
            return parsedValue;
        }
        catch (error) {
            console.log(error);
            throw new common_1.BadRequestException(error.errors);
        }
    }
}
exports.ZodValidationPipe = ZodValidationPipe;
//# sourceMappingURL=ZodValidation.pipe.js.map