"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemCategory = void 0;
const objection_1 = require("objection");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const ItemCategory_meta_1 = require("./ItemCategory.meta");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
let ItemCategory = class ItemCategory extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'items_categories';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        return {
            items: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Item,
                join: {
                    from: 'items_categories.id',
                    to: 'items.categoryId',
                },
            },
        };
    }
    static get modifiers() {
        return {
            sortByCount(query, order = 'asc') {
                query.orderBy('count', order);
            },
        };
    }
};
exports.ItemCategory = ItemCategory;
exports.ItemCategory = ItemCategory = __decorate([
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(ItemCategory_meta_1.ItemCategoryMeta)
], ItemCategory);
//# sourceMappingURL=ItemCategory.model.js.map