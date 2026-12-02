"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Importable = void 0;
const Yup = require("yup");
class Importable {
    importable(_createDTO, _trx) {
        throw new Error('The `importable` function is not defined in service importable.');
    }
    transform(createDTO, _context) {
        return createDTO;
    }
    get concurrency() {
        return 10;
    }
    sampleData() {
        return [];
    }
    paramsValidationSchema() {
        return Yup.object().nullable();
    }
    async validateParams(_params) { }
    transformParams(parmas) {
        return parmas;
    }
}
exports.Importable = Importable;
//# sourceMappingURL=Importable.js.map