"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flatNestedTree = exports.filterNodesDeep = exports.mapValuesDeepReverse = exports.someDeep = exports.reduceDeep = exports.pickDeep = exports.paths = exports.pathToString = exports.pathMatches = exports.omitDeep = exports.mapValues = exports.mapValuesDeep = exports.mapKeysDeep = exports.mapDeep = exports.keysDeep = exports.index = exports.forEachDeep = exports.findValueDeep = exports.findPathDeep = exports.findDeep = exports.filterDeep = exports.exists = exports.eachDeep = exports.condenseDeep = exports.condense = exports.iteratee = void 0;
const _ = require("lodash");
const addDeepdash = require('deepdash');
const { condense, condenseDeep, eachDeep, exists, filterDeep, findDeep, findPathDeep, findValueDeep, forEachDeep, index, keysDeep, mapDeep, mapKeysDeep, mapValuesDeep, mapValues, omitDeep, pathMatches, pathToString, paths, pickDeep, reduceDeep, someDeep, iteratee, } = addDeepdash(_);
exports.condense = condense;
exports.condenseDeep = condenseDeep;
exports.eachDeep = eachDeep;
exports.exists = exists;
exports.filterDeep = filterDeep;
exports.findDeep = findDeep;
exports.findPathDeep = findPathDeep;
exports.findValueDeep = findValueDeep;
exports.forEachDeep = forEachDeep;
exports.index = index;
exports.keysDeep = keysDeep;
exports.mapDeep = mapDeep;
exports.mapKeysDeep = mapKeysDeep;
exports.mapValuesDeep = mapValuesDeep;
exports.mapValues = mapValues;
exports.omitDeep = omitDeep;
exports.pathMatches = pathMatches;
exports.pathToString = pathToString;
exports.paths = paths;
exports.pickDeep = pickDeep;
exports.reduceDeep = reduceDeep;
exports.someDeep = someDeep;
exports.iteratee = iteratee;
const mapValuesDeepReverse = (nodes, callback, config) => {
    const clonedNodes = _.clone(nodes);
    const nodesPaths = paths(nodes, config);
    const reversedPaths = _.reverse(nodesPaths);
    reversedPaths.forEach((pathStack, _i) => {
        const node = _.get(clonedNodes, pathStack);
        const pathString = pathToString(pathStack);
        const children = _.get(clonedNodes, `${pathString}.${config.childrenPath}`, []);
        const mappedNode = callback(node, children);
        if (!mappedNode.children && children) {
            mappedNode.children = children;
        }
        _.set(clonedNodes, pathString, mappedNode);
    });
    return clonedNodes;
};
exports.mapValuesDeepReverse = mapValuesDeepReverse;
const filterNodesDeep = (predicate, nodes) => {
    return condense(reduceDeep(nodes, (accumulator, value, key, parent, context) => {
        const newValue = { ...value };
        if (newValue.children) {
            _.set(newValue, 'children', condense(value.children));
        }
        const isTrue = predicate(newValue, key, parent, context);
        if (isTrue === true) {
            _.set(accumulator, context.path, newValue);
        }
        else if (isTrue === false) {
            _.unset(accumulator, context.path);
        }
        return accumulator;
    }, [], {
        childrenPath: 'children',
        pathFormat: 'array',
        callbackAfterIterate: true,
    }));
};
exports.filterNodesDeep = filterNodesDeep;
const flatNestedTree = (obj, mapper, options) => {
    return reduceDeep(obj, (accumulator, value, key, parentValue, context) => {
        const computedValue = _.omit(value, ['children']);
        const mappedValue = mapper
            ? mapper(computedValue, key, context)
            : computedValue;
        accumulator.push(mappedValue);
        return accumulator;
    }, [], {
        childrenPath: 'children',
        pathFormat: 'array',
        ...options,
    });
};
exports.flatNestedTree = flatNestedTree;
//# sourceMappingURL=deepdash.js.map