"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assocDepthLevelToObjectTree = void 0;
const assocDepthLevelToObjectTree = (objects, level = 1, propertyName = 'level') => {
    for (let i = 0; i < objects.length; i++) {
        const object = objects[i];
        object[propertyName] = level;
        if (object.children) {
            (0, exports.assocDepthLevelToObjectTree)(object.children, level + 1, propertyName);
        }
    }
    return objects;
};
exports.assocDepthLevelToObjectTree = assocDepthLevelToObjectTree;
//# sourceMappingURL=assoc-depth-level-to-object-tree.js.map