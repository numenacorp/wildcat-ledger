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
exports.GetResourceViewsService = void 0;
const common_1 = require("@nestjs/common");
const ResourceService_1 = require("../Resource/ResourceService");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const GetResourceView_transformer_1 = require("./GetResourceView.transformer");
let GetResourceViewsService = class GetResourceViewsService {
    constructor(resourceService, transformerInjectable) {
        this.resourceService = resourceService;
        this.transformerInjectable = transformerInjectable;
    }
    async getResourceViews(resourceName) {
        const resourceModel = this.resourceService.getResourceModel(resourceName);
        const defaultViews = resourceModel().getDefaultViews();
        return this.transformerInjectable.transform(defaultViews, new GetResourceView_transformer_1.GetResourceViewTransformer());
    }
};
exports.GetResourceViewsService = GetResourceViewsService;
exports.GetResourceViewsService = GetResourceViewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService,
        TransformerInjectable_service_1.TransformerInjectable])
], GetResourceViewsService);
//# sourceMappingURL=GetResourceViews.service.js.map