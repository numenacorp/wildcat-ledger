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
exports.TrackingCategoriesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateTrackingCategory_service_1 = require("./commands/CreateTrackingCategory.service");
const EditTrackingCategory_service_1 = require("./commands/EditTrackingCategory.service");
const DeleteTrackingCategory_service_1 = require("./commands/DeleteTrackingCategory.service");
const GetTrackingCategories_service_1 = require("./queries/GetTrackingCategories.service");
const GetTrackingCategory_service_1 = require("./queries/GetTrackingCategory.service");
let TrackingCategoriesApplication = class TrackingCategoriesApplication {
    constructor(createTrackingCategoryService, editTrackingCategoryService, deleteTrackingCategoryService, getTrackingCategoriesService, getTrackingCategoryService) {
        this.createTrackingCategoryService = createTrackingCategoryService;
        this.editTrackingCategoryService = editTrackingCategoryService;
        this.deleteTrackingCategoryService = deleteTrackingCategoryService;
        this.getTrackingCategoriesService = getTrackingCategoriesService;
        this.getTrackingCategoryService = getTrackingCategoryService;
    }
    createTrackingCategory(dto) {
        return this.createTrackingCategoryService.createTrackingCategory(dto);
    }
    editTrackingCategory(categoryId, dto) {
        return this.editTrackingCategoryService.editTrackingCategory(categoryId, dto);
    }
    deleteTrackingCategory(categoryId) {
        return this.deleteTrackingCategoryService.deleteTrackingCategory(categoryId);
    }
    getTrackingCategories() {
        return this.getTrackingCategoriesService.getTrackingCategories();
    }
    getTrackingCategory(categoryId) {
        return this.getTrackingCategoryService.getTrackingCategory(categoryId);
    }
};
exports.TrackingCategoriesApplication = TrackingCategoriesApplication;
exports.TrackingCategoriesApplication = TrackingCategoriesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateTrackingCategory_service_1.CreateTrackingCategoryService,
        EditTrackingCategory_service_1.EditTrackingCategoryService,
        DeleteTrackingCategory_service_1.DeleteTrackingCategoryService,
        GetTrackingCategories_service_1.GetTrackingCategoriesService,
        GetTrackingCategory_service_1.GetTrackingCategoryService])
], TrackingCategoriesApplication);
//# sourceMappingURL=TrackingCategoriesApplication.service.js.map