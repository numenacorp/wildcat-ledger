"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingCategoriesModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const Features_module_1 = require("../Features/Features.module");
const TrackingCategories_controller_1 = require("./TrackingCategories.controller");
const TrackingCategoriesApplication_service_1 = require("./TrackingCategoriesApplication.service");
const CreateTrackingCategory_service_1 = require("./commands/CreateTrackingCategory.service");
const EditTrackingCategory_service_1 = require("./commands/EditTrackingCategory.service");
const DeleteTrackingCategory_service_1 = require("./commands/DeleteTrackingCategory.service");
const CommandTrackingCategoryValidator_service_1 = require("./commands/CommandTrackingCategoryValidator.service");
const GetTrackingCategories_service_1 = require("./queries/GetTrackingCategories.service");
const GetTrackingCategory_service_1 = require("./queries/GetTrackingCategory.service");
const TrackingCategory_1 = require("./models/TrackingCategory");
const TrackingCategoryOption_1 = require("./models/TrackingCategoryOption");
const ManualJournalEntryTrackingCategory_1 = require("./models/ManualJournalEntryTrackingCategory");
const AccountTransactionTrackingCategory_1 = require("./models/AccountTransactionTrackingCategory");
const TrackingCategoriesFeatureGuard_1 = require("./TrackingCategoriesFeatureGuard");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(TrackingCategory_1.TrackingCategory),
    (0, Tenancy_module_1.RegisterTenancyModel)(TrackingCategoryOption_1.TrackingCategoryOption),
    (0, Tenancy_module_1.RegisterTenancyModel)(ManualJournalEntryTrackingCategory_1.ManualJournalEntryTrackingCategory),
    (0, Tenancy_module_1.RegisterTenancyModel)(AccountTransactionTrackingCategory_1.AccountTransactionTrackingCategory),
];
let TrackingCategoriesModule = class TrackingCategoriesModule {
};
exports.TrackingCategoriesModule = TrackingCategoriesModule;
exports.TrackingCategoriesModule = TrackingCategoriesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_2.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, Features_module_1.FeaturesModule, ...models],
        controllers: [TrackingCategories_controller_1.TrackingCategoriesController],
        providers: [
            TrackingCategoriesApplication_service_1.TrackingCategoriesApplication,
            CreateTrackingCategory_service_1.CreateTrackingCategoryService,
            EditTrackingCategory_service_1.EditTrackingCategoryService,
            DeleteTrackingCategory_service_1.DeleteTrackingCategoryService,
            CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator,
            GetTrackingCategories_service_1.GetTrackingCategoriesService,
            GetTrackingCategory_service_1.GetTrackingCategoryService,
            TrackingCategoriesFeatureGuard_1.TrackingCategoriesFeatureGuard,
        ],
        exports: [CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator, ...models],
    })
], TrackingCategoriesModule);
//# sourceMappingURL=TrackingCategories.module.js.map