"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOpaqueKeys = exports.OpaqueKeys = void 0;
exports.withOpaqueKeys = withOpaqueKeys;
require("reflect-metadata");
const OPAQUE_KEYS_METADATA = 'serialize:opaque-keys';
const OpaqueKeys = (...keys) => (target) => {
    Reflect.defineMetadata(OPAQUE_KEYS_METADATA, keys, target);
};
exports.OpaqueKeys = OpaqueKeys;
const getOpaqueKeys = (target) => (typeof target === 'function' &&
    Reflect.getMetadata(OPAQUE_KEYS_METADATA, target)) ||
    [];
exports.getOpaqueKeys = getOpaqueKeys;
const TOKEN_PREFIX = '\u0000opaque:';
const isPlainObject = (value) => typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype;
function withOpaqueKeys(value, keys, rewrite) {
    if (keys.length === 0 || value === null || typeof value !== 'object') {
        return rewrite(value);
    }
    const held = [];
    const hide = (node) => {
        if (Array.isArray(node))
            return node.map(hide);
        if (!isPlainObject(node))
            return node;
        return Object.fromEntries(Object.entries(node).map(([key, child]) => {
            if (keys.includes(key) && child !== null && typeof child === 'object') {
                held.push(child);
                return [key, `${TOKEN_PREFIX}${held.length - 1}`];
            }
            return [key, hide(child)];
        }));
    };
    const restore = (node) => {
        if (typeof node === 'string' && node.startsWith(TOKEN_PREFIX)) {
            return held[Number(node.slice(TOKEN_PREFIX.length))];
        }
        if (Array.isArray(node))
            return node.map(restore);
        if (!isPlainObject(node))
            return node;
        return Object.fromEntries(Object.entries(node).map(([key, child]) => [key, restore(child)]));
    };
    return restore(rewrite(hide(value)));
}
//# sourceMappingURL=OpaqueKeys.js.map