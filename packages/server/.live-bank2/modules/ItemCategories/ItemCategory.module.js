"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemCategoryModule = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const CreateItemCategory_service_1 = require("./commands/CreateItemCategory.service");
const DeleteItemCategory_service_1 = require("./commands/DeleteItemCategory.service");
const EditItemCategory_service_1 = require("./commands/EditItemCategory.service");
const GetItemCategory_service_1 = require("./queries/GetItemCategory.service");
const ItemCategory_application_1 = require("./ItemCategory.application");
const ItemCategory_controller_1 = require("./ItemCategory.controller");
const CommandItemCategoryValidator_service_1 = require("./commands/CommandItemCategoryValidator.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const GetItemCategories_service_1 = require("./queries/GetItemCategories.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const ItemCategoriesExportable_1 = require("./ItemCategoriesExportable");
const ItemCategoriesImportable_1 = require("./ItemCategoriesImportable");
const BulkDeleteItemCategories_service_1 = require("./BulkDeleteItemCategories.service");
const ValidateBulkDeleteItemCategories_service_1 = require("./ValidateBulkDeleteItemCategories.service");
let ItemCategoryModule = class ItemCategoryModule {
};
exports.ItemCategoryModule = ItemCategoryModule;
exports.ItemCategoryModule = ItemCategoryModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, DynamicList_module_1.DynamicListModule],
        controllers: [ItemCategory_controller_1.ItemCategoryController],
        providers: [
            CreateItemCategory_service_1.CreateItemCategoryService,
            EditItemCategory_service_1.EditItemCategoryService,
            GetItemCategory_service_1.GetItemCategoryService,
            GetItemCategories_service_1.GetItemCategoriesService,
            DeleteItemCategory_service_1.DeleteItemCategoryService,
            BulkDeleteItemCategories_service_1.BulkDeleteItemCategoriesService,
            ValidateBulkDeleteItemCategories_service_1.ValidateBulkDeleteItemCategoriesService,
            ItemCategory_application_1.ItemCategoryApplication,
            CommandItemCategoryValidator_service_1.CommandItemCategoryValidatorService,
            ItemCategoriesExportable_1.ItemCategoriesExportable,
            ItemCategoriesImportable_1.ItemCategoriesImportable,
        ],
        exports: [ItemCategoriesExportable_1.ItemCategoriesExportable, ItemCategoriesImportable_1.ItemCategoriesImportable],
    })
], ItemCategoryModule);
//# sourceMappingURL=ItemCategory.module.js.map