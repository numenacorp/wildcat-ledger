"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsStore = void 0;
const metable_options_1 = require("../../constants/metable-options");
const MetableStoreDB_1 = require("../Metable/MetableStoreDB");
class SettingsStore extends MetableStoreDB_1.MetableDBStore {
    constructor(repository, config = metable_options_1.SettingsOptions) {
        super(config);
        this.setExtraColumns(['group']);
        this.setRepository(repository);
    }
}
exports.SettingsStore = SettingsStore;
//# sourceMappingURL=SettingsStore.js.map