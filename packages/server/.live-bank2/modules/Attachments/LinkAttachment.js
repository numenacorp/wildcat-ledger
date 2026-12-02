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
exports.LinkAttachment = void 0;
const core_1 = require("@nestjs/core");
const bluebird = require("bluebird");
const _utils_1 = require("./_utils");
const constants_1 = require("./constants");
const DocumentLink_1 = require("../ChromiumlyTenancy/models/DocumentLink");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../Items/ServiceError");
const InjectAttachable_decorator_1 = require("./decorators/InjectAttachable.decorator");
const Document_model_1 = require("./models/Document.model");
let LinkAttachment = class LinkAttachment {
    constructor(moduleRef, documentLinkModel, documentModel) {
        this.moduleRef = moduleRef;
        this.documentLinkModel = documentLinkModel;
        this.documentModel = documentModel;
    }
    async link(filekey, modelRef, modelId, trx) {
        const attachmentsAttachableModels = (0, InjectAttachable_decorator_1.getAttachableModelsMap)();
        const attachableModel = attachmentsAttachableModels.get(modelRef);
        (0, _utils_1.validateLinkModelExists)(attachableModel);
        const LinkModel = this.moduleRef.get(modelRef, { strict: false });
        const foundFile = await this.documentModel()
            .query(trx)
            .findOne('key', filekey)
            .throwIfNotFound();
        const foundLinkModel = await LinkModel().query(trx).findById(modelId);
        (0, _utils_1.validateLinkModelEntryExists)(foundLinkModel);
        const foundLinks = await this.documentLinkModel()
            .query(trx)
            .where('modelRef', modelRef)
            .where('modelId', modelId)
            .where('documentId', foundFile.id);
        if (foundLinks.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.DOCUMENT_LINK_ALREADY_LINKED);
        }
        await this.documentLinkModel().query(trx).insert({
            modelRef,
            modelId,
            documentId: foundFile.id,
        });
    }
    async bulkLink(filekeys, modelRef, modelId, trx) {
        return bluebird.each(filekeys, async (fieldKey) => {
            try {
                await this.link(fieldKey, modelRef, modelId, trx);
            }
            catch {
            }
        });
    }
};
exports.LinkAttachment = LinkAttachment;
exports.LinkAttachment = LinkAttachment = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(DocumentLink_1.DocumentLink.name)),
    __param(2, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __metadata("design:paramtypes", [core_1.ModuleRef, Function, Function])
], LinkAttachment);
//# sourceMappingURL=LinkAttachment.js.map