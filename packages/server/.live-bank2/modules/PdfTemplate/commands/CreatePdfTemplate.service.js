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
exports.CreatePdfTemplateService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const sanitizePdfTemplateAttributes_1 = require("../utils/sanitizePdfTemplateAttributes");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const PdfTemplate_1 = require("../models/PdfTemplate");
let CreatePdfTemplateService = class CreatePdfTemplateService {
    constructor(uow, eventEmitter, pdfTemplateModel) {
        this.uow = uow;
        this.eventEmitter = eventEmitter;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    createPdfTemplate(createDTO) {
        const { templateName, resource, attributes } = createDTO;
        const sanitizedAttributes = (0, sanitizePdfTemplateAttributes_1.sanitizePdfTemplateAttributes)(attributes);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.pdfTemplate.onCreating, {});
            const pdfTemplate = await this.pdfTemplateModel().query(trx).insert({
                templateName,
                resource,
                attributes: sanitizedAttributes,
            });
            await this.eventEmitter.emitAsync(events_1.events.pdfTemplate.onCreated, {});
            return pdfTemplate;
        });
    }
};
exports.CreatePdfTemplateService = CreatePdfTemplateService;
exports.CreatePdfTemplateService = CreatePdfTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], CreatePdfTemplateService);
//# sourceMappingURL=CreatePdfTemplate.service.js.map