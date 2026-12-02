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
exports.DeletePdfTemplateService = void 0;
const common_1 = require("@nestjs/common");
const types_1 = require("../types");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const PdfTemplate_1 = require("../models/PdfTemplate");
let DeletePdfTemplateService = class DeletePdfTemplateService {
    constructor(pdfTemplateModel, uow, eventEmitter) {
        this.pdfTemplateModel = pdfTemplateModel;
        this.uow = uow;
        this.eventEmitter = eventEmitter;
    }
    async deletePdfTemplate(templateId) {
        const oldPdfTemplate = await this.pdfTemplateModel()
            .query()
            .findById(templateId)
            .throwIfNotFound();
        if (oldPdfTemplate.predefined) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.CANNOT_DELETE_PREDEFINED_PDF_TEMPLATE);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.pdfTemplate.onDeleting, {
                templateId,
                oldPdfTemplate,
                trx,
            });
            await this.pdfTemplateModel().query(trx).deleteById(templateId);
            if (oldPdfTemplate.default) {
                const fallbackTemplate = await this.pdfTemplateModel()
                    .query(trx)
                    .where('resource', oldPdfTemplate.resource)
                    .where('predefined', true)
                    .first();
                if (fallbackTemplate) {
                    await this.pdfTemplateModel()
                        .query(trx)
                        .findById(fallbackTemplate.id)
                        .patch({ default: true });
                }
            }
            await this.eventEmitter.emitAsync(events_1.events.pdfTemplate.onDeleted, {
                templateId,
                oldPdfTemplate,
                trx,
            });
        });
    }
};
exports.DeletePdfTemplateService = DeletePdfTemplateService;
exports.DeletePdfTemplateService = DeletePdfTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [Function, UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2])
], DeletePdfTemplateService);
//# sourceMappingURL=DeletePdfTemplate.service.js.map