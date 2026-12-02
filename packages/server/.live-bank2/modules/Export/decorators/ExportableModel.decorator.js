"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportableModel = ExportableModel;
exports.ExportableService = ExportableService;
exports.getExportableModelMeta = getExportableModelMeta;
exports.getExportableService = getExportableService;
const common_1 = require("@nestjs/common");
const exportableModels = new Map();
const exportableService = new Map();
function ExportableModel() {
    return function (target) {
        const modelName = target.name;
        exportableModels.set(modelName, true);
    };
}
function ExportableService({ name }) {
    return function (target) {
        exportableService.set(name, target);
        (0, common_1.Global)()(target);
    };
}
function getExportableModelMeta(modelName) {
    return exportableModels.get(modelName);
}
function getExportableService(modelName) {
    return exportableService.get(modelName);
}
//# sourceMappingURL=ExportableModel.decorator.js.map