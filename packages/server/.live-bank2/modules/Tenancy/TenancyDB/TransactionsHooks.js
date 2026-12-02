"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsolationLevel = void 0;
exports.waitForTransaction = waitForTransaction;
exports.runAfterTransaction = runAfterTransaction;
var IsolationLevel;
(function (IsolationLevel) {
    IsolationLevel["READ_UNCOMMITTED"] = "read uncommitted";
    IsolationLevel["READ_COMMITTED"] = "read committed";
    IsolationLevel["REPEATABLE_READ"] = "repeatable read";
    IsolationLevel["SERIALIZABLE"] = "serializable";
})(IsolationLevel || (exports.IsolationLevel = IsolationLevel = {}));
function checkIsTransaction(maybeTrx) {
    return Boolean(maybeTrx && maybeTrx.executionPromise);
}
async function waitForTransaction(trx) {
    return Promise.resolve(checkIsTransaction(trx) ? trx.executionPromise : null);
}
function runAfterTransaction(trx, callback) {
    waitForTransaction(trx).then(() => {
        return Promise.resolve(callback()).catch((error) => {
            setTimeout(() => {
                throw error;
            });
        });
    }, () => {
    });
}
//# sourceMappingURL=TransactionsHooks.js.map