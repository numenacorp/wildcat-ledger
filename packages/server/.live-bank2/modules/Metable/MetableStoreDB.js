"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetableDBStore = void 0;
const MetableStore_1 = require("./MetableStore");
const MetableConfig_1 = require("./MetableConfig");
const is_blank_1 = require("../../utils/is-blank");
const parse_boolean_1 = require("../../utils/parse-boolean");
class MetableDBStore extends MetableStore_1.MetableStore {
    constructor(config) {
        super();
        this.loaded = false;
        this.KEY_COLUMN = 'key';
        this.VALUE_COLUMN = 'value';
        this.TYPE_COLUMN = 'type';
        this.repository = null;
        this.extraQuery = (meta) => {
            return {
                key: meta[this.KEY_COLUMN],
                ...this.transfromMetaExtraColumns(meta),
            };
        };
        this.config = new MetableConfig_1.MetableConfig(config);
    }
    transfromMetaExtraColumns(meta) {
        return this.extraColumns.reduce((obj, column) => {
            const metaValue = meta[column];
            if (!(0, is_blank_1.isBlank)(metaValue)) {
                obj[column] = metaValue;
            }
            return obj;
        }, {});
    }
    setRepository(repository) {
        this.repository = repository;
    }
    setExtraQuery(callback) {
        this.extraQuery = callback;
    }
    async save() {
        this.validateStoreIsLoaded();
        await Promise.all([
            this.saveUpdated(this.metadata),
            this.saveDeleted(this.metadata),
            this.saveInserted(this.metadata),
        ]);
    }
    saveUpdated(metadata) {
        const updated = metadata.filter((m) => m._markAsUpdated === true);
        const opers = [];
        updated.forEach((meta) => {
            const updateOper = this.repository
                .update({ [this.VALUE_COLUMN]: meta.value }, { ...this.extraQuery(meta) })
                .then(() => {
                meta._markAsUpdated = false;
            });
            opers.push(updateOper);
        });
        return Promise.all(opers);
    }
    saveDeleted(metadata) {
        const deleted = metadata.filter((m) => m._markAsDeleted === true);
        const opers = [];
        if (deleted.length > 0) {
            deleted.forEach((meta) => {
                const deleteOper = this.repository
                    .deleteBy({
                    ...this.extraQuery(meta),
                })
                    .then(() => {
                    meta._markAsDeleted = false;
                });
                opers.push(deleteOper);
            });
        }
        return Promise.all(opers);
    }
    saveInserted(metadata) {
        const inserted = metadata.filter((m) => m._markAsInserted === true);
        const opers = [];
        inserted.forEach((meta) => {
            const insertData = {
                [this.KEY_COLUMN]: meta.key,
                [this.VALUE_COLUMN]: meta.value,
                ...this.transfromMetaExtraColumns(meta),
            };
            const insertOper = this.repository.create(insertData).then(() => {
                meta._markAsInserted = false;
            });
            opers.push(insertOper);
        });
        return Promise.all(opers);
    }
    async load() {
        const metadata = await this.repository.all();
        const mappedMetadata = this.mapMetadataCollection(metadata);
        this.resetMetadata();
        mappedMetadata.forEach((meta) => {
            this.metadata.push(meta);
        });
        this.loaded = true;
    }
    static parseMetaValue(value, valueType) {
        let parsedValue;
        switch (valueType) {
            case 'number':
                parsedValue = parseFloat(value);
                break;
            case 'boolean':
                parsedValue = (0, parse_boolean_1.parseBoolean)(value, false);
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
    mapMetadata(metadata) {
        const metaType = this.config.getMetaType(metadata.key, metadata.group);
        return {
            key: metadata.key,
            value: MetableDBStore.parseMetaValue(String(metadata.value), metaType),
            ...this.extraColumns.reduce((obj, extraCol) => {
                obj[extraCol] = metadata[extraCol] || null;
                return obj;
            }, {}),
        };
    }
    mapMetadataCollection(metadata) {
        return metadata.map((model) => this.mapMetadata(model));
    }
    validateStoreIsLoaded() {
        if (!this.loaded) {
            throw new Error('You could not save the store before loaded from the storage.');
        }
    }
}
exports.MetableDBStore = MetableDBStore;
//# sourceMappingURL=MetableStoreDB.js.map