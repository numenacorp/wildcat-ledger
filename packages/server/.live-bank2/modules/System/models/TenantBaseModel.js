"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantBaseModel = void 0;
const R = require("ramda");
const Model_1 = require("../../../models/Model");
const CustomViewBaseModel_1 = require("../../CustomViews/CustomViewBaseModel");
const MetadataModel_1 = require("../../DynamicListing/models/MetadataModel");
const SearchableBaseModel_1 = require("../../DynamicListing/models/SearchableBaseModel");
const ResourcableModel_1 = require("../../Resource/models/ResourcableModel");
const ExtendedItem = R.pipe(CustomViewBaseModel_1.CustomViewBaseModelMixin, SearchableBaseModel_1.SearchableBaseModelMixin, ResourcableModel_1.ResourceableModelMixin, MetadataModel_1.MetadataModelMixin)(Model_1.BaseModel);
class TenantBaseModel extends ExtendedItem {
}
exports.TenantBaseModel = TenantBaseModel;
//# sourceMappingURL=TenantBaseModel.js.map