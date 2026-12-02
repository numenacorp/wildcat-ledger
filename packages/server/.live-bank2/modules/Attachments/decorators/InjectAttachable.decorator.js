"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InjectAttachable = InjectAttachable;
exports.getAttachableModelsMap = getAttachableModelsMap;
const attachableModelsMap = new Map();
function InjectAttachable() {
    return function (target) {
        attachableModelsMap.set(target.name, true);
    };
}
function getAttachableModelsMap() {
    return attachableModelsMap;
}
//# sourceMappingURL=InjectAttachable.decorator.js.map