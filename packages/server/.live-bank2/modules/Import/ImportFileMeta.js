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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportFileMeta = void 0;
const common_1 = require("@nestjs/common");
const Import_1 = require("./models/Import");
const ImportFileMetaTransformer_1 = require("./ImportFileMetaTransformer");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
let ImportFileMeta = class ImportFileMeta {
    constructor(transformer, tenancyContext, importModel) {
        this.transformer = transformer;
        this.tenancyContext = tenancyContext;
        this.importModel = importModel;
    }
    async getImportMeta(importId) {
        const tenant = await this.tenancyContext.getTenant();
        const tenantId = tenant.id;
        const importFile = await this.importModel
            .query()
            .where('tenantId', tenantId)
            .findOne('importId', importId);
        return this.transformer.transform(importFile, new ImportFileMetaTransformer_1.ImportFileMetaTransformer());
    }
};
exports.ImportFileMeta = ImportFileMeta;
exports.ImportFileMeta = ImportFileMeta = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Import_1.ImportModel.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        TenancyContext_service_1.TenancyContext, Object])
], ImportFileMeta);
//# sourceMappingURL=ImportFileMeta.js.map