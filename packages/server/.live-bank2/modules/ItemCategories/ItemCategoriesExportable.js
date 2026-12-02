"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemCategoriesExportable = void 0;
const common_1 = require("@nestjs/common");
const Exportable_1 = require("../Export/Exportable");
const ItemCategory_application_1 = require("./ItemCategory.application");
const ExportableModel_decorator_1 = require("../Export/decorators/ExportableModel.decorator");
const ItemCategory_model_1 = require("./models/ItemCategory.model");
let ItemCategoriesExportable = class ItemCategoriesExportable extends Exportable_1.Exportable {
    constructor(itemCategoryApp) {
        super();
        this.itemCategoryApp = itemCategoryApp;
    }
    exportable(query) {
        const parsedQuery = {
            ...query,
        };
        return this.itemCategoryApp
            .getItemCategories(parsedQuery)
            .then((output) => output);
    }
};
exports.ItemCategoriesExportable = ItemCategoriesExportable;
exports.ItemCategoriesExportable = ItemCategoriesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: ItemCategory_model_1.ItemCategory.name }),
    __metadata("design:paramtypes", [ItemCategory_application_1.ItemCategoryApplication])
], ItemCategoriesExportable);
//# sourceMappingURL=ItemCategoriesExportable.js.map