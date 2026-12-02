"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetableStore = void 0;
const lodash_1 = require("lodash");
const items_start_with_1 = require("../../utils/items-start-with");
class MetableStore {
    constructor() {
        this.metadata = [];
        this.model = null;
        this.extraColumns = [];
    }
    setExtraColumns(columns) {
        this.extraColumns = columns;
    }
    find(query) {
        const { key, value: _value, ...extraColumns } = this.parseQuery(query);
        return this.metadata.find((meta) => {
            const isSameKey = meta.key === key;
            const sameExtraColumns = this.extraColumns.some((extraColumn) => extraColumns[extraColumn] === meta[extraColumn]);
            const isSameExtraColumns = sameExtraColumns || (0, lodash_1.isEmpty)(extraColumns);
            return isSameKey && isSameExtraColumns;
        });
    }
    all() {
        const stripInternalKeys = (meta) => {
            const keysToOmit = (0, items_start_with_1.itemsStartWith)(Object.keys(meta), '_');
            const result = {
                key: meta.key,
                value: meta.value,
                group: meta.group,
            };
            for (const [k, v] of Object.entries(meta)) {
                if (!keysToOmit.includes(k) &&
                    k !== 'key' &&
                    k !== 'value' &&
                    k !== 'group') {
                    result[k] = v;
                }
            }
            return result;
        };
        return this.metadata
            .filter((meta) => !meta._markAsDeleted)
            .map(stripInternalKeys);
    }
    get(query, defaultValue) {
        const metadata = this.find(query);
        return metadata
            ? metadata.value
            : typeof defaultValue !== 'undefined'
                ? defaultValue
                : null;
    }
    remove(query) {
        const metadata = this.find(query);
        if (metadata) {
            metadata._markAsDeleted = true;
        }
    }
    removeAll(_group = 'default') {
        this.metadata = this.metadata.map((meta) => ({
            ...meta,
            _markAsDeleted: true,
        }));
    }
    set(query, metaValue) {
        if (Array.isArray(query)) {
            const metadata = query;
            metadata.forEach((meta) => {
                this.set(meta);
            });
            return;
        }
        const { key, value, ...extraColumns } = this.parseQuery(query);
        const metadata = this.find(query);
        const newValue = metaValue || value;
        if (metadata) {
            metadata.value = newValue;
            metadata._markAsUpdated = true;
        }
        else {
            this.metadata.push({
                value: newValue,
                key,
                ...extraColumns,
                group: extraColumns?.group || 'default',
                _markAsInserted: true,
            });
        }
    }
    parseQuery(query) {
        return typeof query !== 'object' ? { key: query } : { ...query };
    }
    static formatMetaValue(value, valueType) {
        let parsedValue;
        switch (valueType) {
            case 'number':
                parsedValue = `${value}`;
                break;
            case 'boolean':
                parsedValue = value ? '1' : '0';
                break;
            case 'json':
                parsedValue = JSON.stringify(parsedValue);
                break;
            default:
                parsedValue = value;
                break;
        }
        return parsedValue;
    }
    from(meta) {
        if (Array.isArray(meta)) {
            meta.forEach((m) => {
                this.from(m);
            });
            return;
        }
        this.metadata.push(meta);
    }
    toArray() {
        return this.metadata;
    }
    resetMetadata() {
        this.metadata = [];
    }
}
exports.MetableStore = MetableStore;
//# sourceMappingURL=MetableStore.js.map