"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isOutOfRange = exports.isDuplicateKey = exports.isDeadlock = void 0;
const codeOf = (error) => error?.code ?? error?.nativeError?.code;
const messageOf = (error) => String(error?.sqlMessage ?? error?.nativeError?.sqlMessage ?? error?.message ?? '');
const isDeadlock = (error) => codeOf(error) === 'ER_LOCK_DEADLOCK' ||
    messageOf(error).includes('ER_LOCK_DEADLOCK');
exports.isDeadlock = isDeadlock;
const isDuplicateKey = (error, indexName) => {
    const duplicate = codeOf(error) === 'ER_DUP_ENTRY' ||
        messageOf(error).includes('ER_DUP_ENTRY');
    if (!duplicate || !indexName)
        return duplicate;
    return messageOf(error).toLowerCase().includes(indexName.toLowerCase());
};
exports.isDuplicateKey = isDuplicateKey;
const isOutOfRange = (error) => codeOf(error) === 'ER_WARN_DATA_OUT_OF_RANGE' ||
    messageOf(error).includes('ER_WARN_DATA_OUT_OF_RANGE') ||
    messageOf(error).includes('Out of range value');
exports.isOutOfRange = isOutOfRange;
//# sourceMappingURL=dbErrors.js.map