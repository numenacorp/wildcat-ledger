"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaleVersion = exports.VERSION_ERRORS = void 0;
exports.requireVersion = requireVersion;
exports.raiseVersion = raiseVersion;
exports.refusingStale = refusingStale;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const serialize_interceptor_1 = require("../../../common/interceptors/serialize.interceptor");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
exports.VERSION_ERRORS = {
    VERSION_REQUIRED: 'VERSION_REQUIRED',
    STALE_VERSION: 'STALE_VERSION',
};
class StaleVersion extends Error {
}
exports.StaleVersion = StaleVersion;
function requireVersion(value) {
    const version = typeof value === 'string' ? Number(value) : value;
    if (typeof version !== 'number' ||
        !Number.isInteger(version) ||
        version < 1) {
        throw new ServiceError_1.ServiceError(exports.VERSION_ERRORS.VERSION_REQUIRED, 'A change names the version of the record it was made from.');
    }
    return version;
}
async function raiseVersion(trx, table, where, expected) {
    const query = trx(table).where(where);
    if (expected !== undefined)
        query.where({ version: expected });
    const changed = await query.increment('version', 1);
    if (expected !== undefined && Number(changed) === 0)
        throw new StaleVersion();
}
async function refusingStale(run, current) {
    try {
        return await run();
    }
    catch (error) {
        if (!(error instanceof StaleVersion))
            throw error;
        throw new ServiceError_1.ServiceError(exports.VERSION_ERRORS.STALE_VERSION, 'The record has changed since it was read. Read it again and make the change on what it is now.', { current: (0, OpaqueKeys_1.withOpaqueKeys)(await current(), ['metadata'], serialize_interceptor_1.camelToSnake) }, common_1.HttpStatus.CONFLICT);
    }
}
//# sourceMappingURL=versions.js.map