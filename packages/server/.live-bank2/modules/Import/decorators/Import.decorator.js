"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportableModel = ImportableModel;
exports.ImportableService = ImportableService;
exports.getImportableModelMeta = getImportableModelMeta;
exports.getImportableService = getImportableService;
const common_1 = require("@nestjs/common");
const importableModels = new Map();
const importableService = new Map();
function ImportableModel() {
    return function (target) {
        const modelName = target.name;
        importableModels.set(modelName, true);
    };
}
function ImportableService({ name }) {
    return function (target) {
        importableService.set(name, target);
        (0, common_1.Global)()(target);
    };
}
function getImportableModelMeta(modelName) {
    return importableModels.get(modelName);
}
function getImportableService(modelName) {
    return importableService.get(modelName);
}
//# sourceMappingURL=Import.decorator.js.map