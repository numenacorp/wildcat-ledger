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
exports.UnlinkAttachment = void 0;
const bluebird = require("bluebird");
const lodash_1 = require("lodash");
const _utils_1 = require("./_utils");
const common_1 = require("@nestjs/common");
const DocumentLink_model_1 = require("./models/DocumentLink.model");
const Document_model_1 = require("./models/Document.model");
const InjectAttachable_decorator_1 = require("./decorators/InjectAttachable.decorator");
const core_1 = require("@nestjs/core");
let UnlinkAttachment = class UnlinkAttachment {
    constructor(moduleRef, documentModel, documentLinkModel) {
        this.moduleRef = moduleRef;
        this.documentModel = documentModel;
        this.documentLinkModel = documentLinkModel;
    }
    async unlink(filekey, modelRef, modelId, trx) {
        const attachmentsAttachableModels = (0, InjectAttachable_decorator_1.getAttachableModelsMap)();
        const attachableModel = attachmentsAttachableModels.get(modelRef);
        (0, _utils_1.validateLinkModelExists)(attachableModel);
        const LinkModel = this.moduleRef.get(modelRef, { strict: false });
        const foundLinkModel = await LinkModel().query(trx).findById(modelId);
        (0, _utils_1.validateLinkModelEntryExists)(foundLinkModel);
        const document = await this.documentModel()
            .query(trx)
            .findOne('key', filekey);
        await this.documentLinkModel()
            .query(trx)
            .where('modelRef', modelRef)
            .where('modelId', modelId)
            .where('documentId', document.id)
            .delete();
    }
    async bulkUnlink(filekeys, modelRef, modelId, trx) {
        await bluebird.each(filekeys, (fieldKey) => {
            try {
                this.unlink(fieldKey, modelRef, modelId, trx);
            }
            catch {
            }
        });
    }
    async unlinkUnpresentedKeys(presentedKeys, modelRef, modelId, trx) {
        const modelLinks = await this.documentLinkModel()
            .query(trx)
            .where('modelRef', modelRef)
            .where('modelId', modelId)
            .withGraphFetched('document');
        const modelLinkKeys = modelLinks.map((link) => link.document.key);
        const unpresentedKeys = (0, lodash_1.difference)(modelLinkKeys, presentedKeys);
        await this.bulkUnlink(unpresentedKeys, modelRef, modelId, trx);
    }
    async unlinkAllModelKeys(modelRef, modelId, trx) {
        const modelLinks = await this.documentLinkModel()
            .query(trx)
            .where('modelRef', modelRef)
            .where('modelId', modelId)
            .withGraphFetched('document');
        const modelLinkKeys = modelLinks.map((link) => link.document.key);
        await this.bulkUnlink(modelLinkKeys, modelRef, modelId, trx);
    }
};
exports.UnlinkAttachment = UnlinkAttachment;
exports.UnlinkAttachment = UnlinkAttachment = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __param(2, (0, common_1.Inject)(DocumentLink_model_1.DocumentLinkModel.name)),
    __metadata("design:paramtypes", [core_1.ModuleRef, Function, Function])
], UnlinkAttachment);
//# sourceMappingURL=UnlinkAttachment.js.map